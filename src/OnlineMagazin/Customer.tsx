import "./Customer.css";
import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import Rodal from "rodal";
import "rodal/lib/rodal.css";
import axios from "axios";
import { auth, db } from "../FireBase/FireBase";

const BOT_TOKEN = "8706416084:AAEi9IGhWVAsiDRv7j-cyjR1IZRJku4OFIk";
const CHAT_ID = "8428659368";
const TELEGRAM_URL = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

type Category = {
  id: string;
  name: string;
};

type Product = {
  id: string;
  title: string;
  price: number;
  image: string;
  categoryId: string;
};

type BasketItem = Product & {
  basketId: string;
  quantity: number;
  userId: string;
  userEmail: string | null;
  userName: string | null;
};

function Customer() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [basket, setBasket] = useState<BasketItem[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState("all");
  const [modal, setModal] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    getData();
  }, []);

  async function getData() {
    const user = auth.currentUser;

    const categorySnapshot = await getDocs(collection(db, "categories"));
    const productSnapshot = await getDocs(collection(db, "products"));

    const categoryData = categorySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Category[];

    const productData = productSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Product[];

    let basketData: BasketItem[] = [];

    if (user) {
      const basketQuery = query(
        collection(db, "basket"),
        where("userId", "==", user.uid)
      );

      const basketSnapshot = await getDocs(basketQuery);

      basketData = basketSnapshot.docs.map((doc) => ({
        basketId: doc.id,
        ...doc.data(),
      })) as BasketItem[];
    }

    setCategories(categoryData);
    setProducts(productData);
    setBasket(basketData);
  }

  const filteredProducts =
    selectedCategoryId === "all"? products: products.filter((item) => item.categoryId === selectedCategoryId);

  const totalPrice = basket.reduce((sum, item) => sum + item.price * item.quantity,
    0
  );

  async function addToBasket(product: Product) {
    const user = auth.currentUser;

    if (!user) {
      navigate("/login");
      return;
    }

    const found = basket.find((item) => item.id === product.id);

    if (found) {
      await updateDoc(doc(db, "basket", found.basketId), {
        quantity: found.quantity + 1,
      });

      setBasket(
        basket.map((item) =>
          item.id === product.id? { ...item, quantity: item.quantity + 1 }: item
        )
      );
    } else {
      const newBasketItem = {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        categoryId: product.categoryId,
        quantity: 1,
        userId: user.uid,
        userEmail: user.email,
        userName: user.displayName || user.email,
      };

      const res = await addDoc(collection(db, "basket"), newBasketItem);

      setBasket([
        ...basket,
        {
          basketId: res.id,
          ...newBasketItem,
        },
      ]);
    }
  }

  async function increment(item: BasketItem) {
    await updateDoc(doc(db, "basket", item.basketId), {
      quantity: item.quantity + 1,
    });

    setBasket(
      basket.map((basketItem) =>
        basketItem.basketId === item.basketId
          ? { ...basketItem, quantity: basketItem.quantity + 1 }
          : basketItem
      )
    );
  }

  async function decrement(item: BasketItem) {
    if (item.quantity === 1) {
      await removeItem(item);
      return;
    }

    await updateDoc(doc(db, "basket", item.basketId), {
      quantity: item.quantity - 1,
    });

    setBasket(
      basket.map((basketItem) =>
        basketItem.basketId === item.basketId
          ? { ...basketItem, quantity: basketItem.quantity - 1 }
          : basketItem
      )
    );
  }

  async function removeItem(item: BasketItem) {
    await deleteDoc(doc(db, "basket", item.basketId));

    setBasket(
      basket.filter((basketItem) => basketItem.basketId !== item.basketId)
    );
  }

  const yuborish = async (basketItems: BasketItem[]) => {
    const user = auth.currentUser;

    const productsText = basketItems
      .map(
        (item, index) =>
          `${index + 1}. ${item.title} - ${item.quantity} ta - $${
            item.price * item.quantity
          }`
      )
      .join("\n");

    await axios.post(TELEGRAM_URL, {
      chat_id: CHAT_ID,
      text: `
Yangi buyurtma!

User: ${user?.displayName || user?.email}
Email: ${user?.email}

Mahsulotlar:
${productsText}

Jami: $${totalPrice}
      `,
    });
  };

  async function sendOrder() {
    if (basket.length === 0) return;

    const user = auth.currentUser;

    if (!user) {
      setModal(false);
      navigate("/login");
      return;
    }

    await addDoc(collection(db, "orders"), {
      userId: user.uid,
      userEmail: user.email,
      userName: user.displayName || user.email,
      items: basket,
      totalPrice,
      createdAt: new Date().toISOString(),
    });

    try {
      await yuborish(basket);
      alert("Buyurtma yuborildi!");
    } catch (error) {
      console.log(error);
      alert("Xatolik");
    }

    const deletePromises = basket.map((item) =>
      deleteDoc(doc(db, "basket", item.basketId))
    );

    await Promise.all(deletePromises);

    setBasket([]);
    setModal(false);
  }

  return (
    <div className="customer-page">
      <div className="customer-hero">
        <div>
          <h1>Online Magazin</h1>
          <p>Sevimli mahsulotlaringizni qulay tanlang</p>
        </div>

        <button className="basket-btn" onClick={() => setModal(true)}>
          Basket <span>{basket.length}</span>
        </button>
      </div>

      <div className="customer-categories">
        <button
          className={selectedCategoryId === "all" ? "active" : ""}
          onClick={() => setSelectedCategoryId("all")}
        >
          Barchasi
        </button>

        {categories.map((item) => (
          <button
            key={item.id}
            className={selectedCategoryId === item.id ? "active" : ""}
            onClick={() => setSelectedCategoryId(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="customer-products">
        {filteredProducts.length === 0 ? (
          <div className="customer-empty">Bu categoryda mahsulot yo'q</div>
        ) : (
          filteredProducts.map((item) => (
            <div className="customer-card" key={item.id}>
              <div className="customer-img">
                {item.image ? (
                  <img src={item.image} alt={item.title} />
                ) : (
                  <span>No image</span>
                )}
              </div>

              <div className="customer-info">
                <h3>{item.title}</h3>
                <p>${item.price}</p>
                <button onClick={() => addToBasket(item)}>
                  Savatga qo'shish
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <Rodal
        visible={modal}
        onClose={() => setModal(false)}
        width={560}
        height={520}
        customStyles={{ borderRadius: "18px", padding: 0 }}
      >
        <div className="basket-modal-head">
          <h3>Savat</h3>
          <span>{basket.length} mahsulot</span>
        </div>

        <div className="basket-modal-body">
          {basket.length === 0 ? (
            <div className="basket-empty">Savat bo'sh</div>
          ) : (
            basket.map((item) => (
              <div className="basket-item" key={item.basketId}>
                <div className="basket-img">
                  {item.image ? (
                    <img src={item.image} alt={item.title} />
                  ) : (
                    <span>No image</span>
                  )}
                </div>

                <div className="basket-info">
                  <h4>{item.title}</h4>
                  <p>${item.price}</p>
                </div>

                <div className="basket-count">
                  <button onClick={() => decrement(item)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increment(item)}>+</button>
                </div>

                <button
                  className="basket-remove"
                  onClick={() => removeItem(item)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

        <div className="basket-modal-foot">
          <div>
            <span>Jami:</span>
            <b>${totalPrice}</b>
          </div>

          <div className="basket-footer-actions">
            <button
              className="basket-close-btn"
              onClick={() => setModal(false)}
            >
              Yopish
            </button>

            <button className="basket-send-btn" onClick={sendOrder}>
              Yuborish
            </button>
          </div>
        </div>
      </Rodal>
    </div>
  );
}

export default Customer;


