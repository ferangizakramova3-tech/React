import { createSlice } from "@reduxjs/toolkit";
export type Category={
    id:string;
    name:string
} 
type categoryState={
    categories:Category[];
    name:string;
    editId:string
}

const initialState:categoryState={
    categories:[],
    name:"",
    editId:""
}
export const categorySlice=createSlice({
    name:"categories",
    initialState,
    reducers:{
        setCategories:(state,action)=>{
            state.categories=action.payload
        },
        setCategoryName:(state,action)=>{
            state.name=action.payload
        },
        addCategory:(state,action)=>{
            state.categories.push(action.payload)
        },
        deleteCategory:(state,action)=>{
            state.categories.filter((a)=>a.id!==action.payload)
        },
        clearCategory:(state)=>{
            state.name="",
            state.editId=""
        }
    }
})

export const {setCategories,setCategoryName,addCategory,deleteCategory,clearCategory}=categorySlice.actions
export default categorySlice.reducer