import { useAppDispatch, useAppSelector } from "./hook"
import { addCategory, setCategories, setCategoryName, clearCategory } from "./CategorySlice"
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../FireBase/FireBase";
import { useEffect, useState } from "react";
import Rodal from "rodal"
import "rodal/lib/rodal.css"
import "./Category.css"


function Category() {
const dispatch=useAppDispatch()
const {name,categories}=useAppSelector((state)=>state.category)
const [modal, setModal] = useState(false)

useEffect(()=>{
    async function getCategories(){
            const querySnapshot = await getDocs(collection(db, "categories"))

            const data = querySnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }))
            dispatch(setCategories(data))
    }
    getCategories()
},[])

async function handleSave(){
            const res = await addDoc(collection(db, "categories"), {
            name
        })

        dispatch(addCategory({
            id: res.id,
            name
        }))

        dispatch(clearCategory())
        setModal(false)
}
    function openModal() {
        dispatch(clearCategory())
        setModal(true)
    }
  return (
    <div className="cat-page">
            <div className="cat-header">
                <div>
                    <h1>Categories</h1>
                    <p>Mahsulot kategoriyalarini boshqarish</p>
                </div>

                <button className="cat-add-btn" onClick={openModal}>
                    Add Category
                </button>
            </div>

            <div className="cat-list">
                {categories.length === 0 ? (
                    <div className="cat-empty">Hali category qo'shilmagan</div>
                ) : (
                    categories.map((item) => (
                        <div className="cat-card" key={item.id}>
                            <div>
                                <h3>{item.name}</h3>
                                <p>ID: {item.id}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <Rodal
                visible={modal}
                onClose={() => setModal(false)}
                width={430}
                height={260}
                customStyles={{ borderRadius: "18px", padding: 0 }}
            >
                <div className="cat-modal-head">
                    <h3>Yangi category</h3>
                </div>

                <div className="cat-modal-body">
                    <label>Category nomi</label>
                    <input
                        className="cat-input"
                        placeholder="Masalan: Telefonlar"
                        value={name}
                        onChange={(e) => dispatch(setCategoryName(e.target.value))}
                    />
                </div>

                <div className="cat-modal-foot">
                    <button className="cat-cancel" onClick={() => setModal(false)}>
                        Bekor
                    </button>
                    <button className="cat-save" onClick={handleSave}>
                        Save
                    </button>
                </div>
            </Rodal>
        </div>
    )
  
}

export default Category