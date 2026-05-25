import { createSlice } from "@reduxjs/toolkit"

type Product = {
    id: string
    title: string
    price: number
    image: string
    categoryId: string
}

type ProductState = {
    products: Product[]
    title: string
    price: number
    image: string
    categoryId: string
    editId: string        
}

const initialState: ProductState = {
    products: [],
    title: "",
    price: 0,
    image: "",
    categoryId: "",
    editId: ""            
}

const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {
        setProducts: (state, action) => {
            state.products = action.payload
        },
        setProductTitle: (state, action) => {
            state.title = action.payload
        },
        setProductPrice: (state, action) => {
            state.price = action.payload
        },
        setProductImage: (state, action) => {
            state.image = action.payload
        },
        setProductCategoryId: (state, action) => {
            state.categoryId = action.payload
        },
        addProduct: (state, action) => {
            state.products.push(action.payload)
        },

        
        startEditProduct: (state, action) => {
            const found = state.products.find((p) => p.id === action.payload)
            if (found) {
                state.editId = found.id        
                state.title = found.title
                state.price = found.price
                state.image = found.image
                state.categoryId = found.categoryId
            }
        },

        editProduct: (state) => {
            const index = state.products.findIndex((p) => p.id === state.editId)
            if (index !== -1) {
                state.products[index] = {
                    id: state.editId,
                    title: state.title,
                    price: state.price,
                    image: state.image,
                    categoryId: state.categoryId   
                }
            }
     
            state.editId = ""
            state.title = ""
            state.price = 0
            state.image = ""
            state.categoryId = ""
        },

        clearProduct: (state) => {
            state.editId = ""
            state.title = ""
            state.price = 0
            state.image = ""
            state.categoryId = ""
        },

        deleteProduct: (state, action) => {
            state.products = state.products.filter((p) => p.id !== action.payload)
        }
    }
})

export const {
    setProducts,
    setProductTitle,
    setProductPrice,
    setProductImage,
    setProductCategoryId,
    addProduct,
    clearProduct,
    startEditProduct,
    editProduct,
    deleteProduct
} = productSlice.actions

export default productSlice.reducer
