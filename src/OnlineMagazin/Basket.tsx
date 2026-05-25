import "./Basket.css";
import { useEffect, useState } from "react";
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { db } from "../FireBase/FireBase";

type OrderItem = {
  id: string;
  basketId: string;
  title: string;
  price: number;
  image: string;
  categoryId: string;
  quantity: number;
  userId: string;
  userEmail: string | null;
  userName: string | null;
};

type Order = {
  id: string;
  items: OrderItem[];
  totalPrice: number;
  createdAt: string;
  userId: string;
  userEmail: string | null;
  userName: string | null;
};

function Basket() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    getOrders();
  }, []);

  async function getOrders() {
    const snapshot = await getDocs(collection(db, "orders"));

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Order[];

    setOrders(data);
  }

  async function deleteOrder(id: string) {
    await deleteDoc(doc(db, "orders", id));
    setOrders(orders.filter((item) => item.id !== id));
  }

  return (
    <div className="admin-basket-page">
      <div className="admin-basket-header">
        <div>
          <h1>Buyurtmalar</h1>
          <p>Foydalanuvchilar yuborgan savatlar</p>
        </div>

        <span>{orders.length} ta buyurtma</span>
      </div>

      <div className="orders-list">
        {orders.length === 0 ? (
          <div className="orders-empty">Hali buyurtma yo'q</div>
        ) : (
          orders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-top">
                <div>
                  <h3>{order.userName || "Noma'lum user"}</h3>
                  <p>{order.userEmail || "Email yo'q"}</p>
                </div>

                <div className="order-actions">
                  <b>${order.totalPrice}</b>
                  <button onClick={() => deleteOrder(order.id)}>
                    O'chirish
                  </button>
                </div>
              </div>

              <div className="order-items">
                {order.items.map((item) => (
                  <div className="order-item" key={item.basketId}>
                    <div className="order-img">
                      {item.image ? (
                        <img src={item.image} alt={item.title} />
                      ) : (
                        <span>No image</span>
                      )}
                    </div>

                    <div className="order-info">
                      <h4>{item.title}</h4>
                      <p>
                        ${item.price} × {item.quantity}
                      </p>
                    </div>

                    <strong>${item.price * item.quantity}</strong>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Basket;

