import "./Product.css"
import Rodal from "rodal"
import "rodal/lib/rodal.css"
import { useEffect, useRef, useState } from "react"
import { addDoc, collection, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore"
import { db } from "../FireBase/FireBase"
import { useAppDispatch, useAppSelector } from "./hook"
import { setCategories } from "./CategorySlice"
import {
    addProduct,
    clearProduct,
    setProductCategoryId,
    setProductImage,
    setProductPrice,
    setProductTitle,
    setProducts,
    startEditProduct,
    editProduct,
    deleteProduct
} from "./ProductSlice"

function Product() {
    const dispatch = useAppDispatch()
    const forImg = useRef<HTMLInputElement>(null)

    const { categories } = useAppSelector((state) => state.category)
    const { products, title, image, price, categoryId, editId } = useAppSelector(
        (state) => state.product
    )

    const [modal, setModal] = useState(false)

    useEffect(() => {
        async function getData() {
            const categorySnapshot = await getDocs(collection(db, "categories"))
            const productSnapshot = await getDocs(collection(db, "products"))

            const categoryData = categorySnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }))
            const productData = productSnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }))

            dispatch(setCategories(categoryData))
            dispatch(setProducts(productData))
        }
        getData()
    }, [])


    function handleImageChange() {
        const myfile = forImg.current!.files![0]
        if (!myfile) return

        let fileReader = new FileReader()
        fileReader.onload = function (event) {
            const base64Url = event.target!.result as string
            dispatch(setProductImage(base64Url))
        }
        fileReader.readAsDataURL(myfile)
    }

    async function handleSave() {
        if (editId) {
            await updateDoc(doc(db, "products", editId), {
                title,
                price,
                image,
                categoryId
            })
            dispatch(editProduct())
        } else {
            const newProduct = { title, price, image, categoryId }
            const res = await addDoc(collection(db, "products"), newProduct)
            dispatch(addProduct({ id: res.id, ...newProduct }))
        }

        dispatch(clearProduct())
        setModal(false)
    }

    function openEdit(id: string) {
        dispatch(startEditProduct(id))
        setModal(true)
    }

    async function handleDelete(id: string) {
        await deleteDoc(doc(db, "products", id))
        dispatch(deleteProduct(id))
    }

    function openModal() {
        dispatch(clearProduct())
        setModal(true)
    }

    function getCategoryName(id: string) {
        const found = categories.find((item) => item.id === id)
        return found ? found.name : "No category"
    }

    return (
        <div className="pro-page">
            <div className="pro-header">
                <div>
                    <h1>Products</h1>
                    <p>Mahsulotlarni boshqarish</p>
                </div>
                <button className="pro-add-btn" onClick={openModal}>
                    Add Product
                </button>
            </div>

            <div className="pro-list">
                {products.length === 0 ? (
                    <div className="pro-empty">Hali product qo'shilmagan</div>
                ) : (
                    products.map((item) => (
                        <div className="pro-card" key={item.id}>
                            <div className="pro-img">
                                {item.image ? (
                                    <img src={item.image} alt={item.title} />
                                ) : (
                                    <span>No image</span>
                                )}
                            </div>
                            <div className="pro-info">
                                <h3>{item.title}</h3>
                                <div className="pro-meta">
                                    <span>{getCategoryName(item.categoryId)}</span>
                                    <b>${item.price}</b>
                                </div>
                                <button onClick={() => openEdit(item.id)}>✏️ Edit</button>
                                <button onClick={() => handleDelete(item.id)}>🗑️ Delete</button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <Rodal
                visible={modal}
                onClose={() => setModal(false)}
                width={460}
                height={500}
                customStyles={{ borderRadius: "18px", padding: 0 }}
            >
                <div className="pro-modal-head">
                    <h3>{editId ? "Productni tahrirlash" : "Yangi product"}</h3>
                </div>

                <div className="pro-modal-body">
                    <label>Product nomi</label>
                    <input
                        className="pro-input"
                        placeholder="Masalan: iPhone 15"
                        value={title}
                        onChange={(e) => dispatch(setProductTitle(e.target.value))}
                    />

                    <label>Narxi</label>
                    <input
                        className="pro-input"
                        type="number"
                        placeholder="Masalan: 1200"
                        value={price}
                        onChange={(e) => dispatch(setProductPrice(Number(e.target.value)))}
                    />

                    <label>Rasm</label>
                    <input
                        ref={forImg}
                        className="pro-input"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                    />
                    {image && (
                        <img
                            src={image}
                            alt="preview"
                            style={{
                                width: "100%",
                                height: "100px",
                                objectFit: "cover",
                                borderRadius: "8px",
                                marginBottom: "8px"
                            }}
                        />
                    )}

                    <label>Category</label>
                    <select
                        className="pro-input"
                        value={categoryId}
                        onChange={(e) => dispatch(setProductCategoryId(e.target.value))}
                    >
                        <option value="">Category tanlang</option>
                        {categories.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="pro-modal-foot">
                    <button className="pro-cancel" onClick={() => setModal(false)}>
                        Bekor
                    </button>
                    <button className="pro-save" onClick={handleSave}>
                        {editId ? "Yangilash" : "Saqlash"}
                    </button>
                </div>
            </Rodal>
        </div>
    )
}

export default Product