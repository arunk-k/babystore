import { createSlice } from "@reduxjs/toolkit"
import { addProduct, deleteProduct, fetchProducts, updateProduct } from "./productThunks"

const productSlice = createSlice({
  name: 'products',
  initialState: {
    products: [],
    loading: false,
    error: ""
  },
  extraReducers: (builder) => {

    builder.addCase(fetchProducts.pending, state => { state.loading = true })
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.products = action.payload
      state.loading = false
    })
    builder.addCase(fetchProducts.rejected, state => {
      state.loading = false
      state.error = "Failed to load products"
    })

    builder.addCase(addProduct.fulfilled, (state, action) => {
      state.products.push(action.payload)
    })

    builder.addCase(updateProduct.fulfilled, (state, action) => {
      state.products = state.products.map(item =>
        item._id === action.payload._id ? action.payload : item
      )
    })

    builder.addCase(deleteProduct.fulfilled, (state, action) => {
      state.products = state.products.filter(item => item._id !== action.payload)
    })
  }
})

export default productSlice.reducer
