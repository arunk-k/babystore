import { createAsyncThunk } from "@reduxjs/toolkit"
import { addProductApi, deleteProductApi, getProductsApi, updateProductApi } from "../services/productApi"

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
    const res = await getProductsApi()
    return res.data
})

export const addProduct = createAsyncThunk('products/addProduct', async (data) => {
    const res = await addProductApi(data)
    return res.data
})

export const updateProduct = createAsyncThunk('products/updateProduct', async ({ id, updatedData }) => {
    const res = await updateProductApi(id, updatedData)
    return res.data
})

export const deleteProduct = createAsyncThunk('products/deleteProduct', async (id) => {
    await deleteProductApi(id)
    return id
})
