import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	products: JSON.parse(localStorage.getItem('products')) || [],
}

export const ProductsSlice = createSlice({
	name: 'PRODUCTS',
	initialState,
	reducers: {
		addProducts(state, action) {
			let res = [...state.products, action.payload]
			localStorage.setItem('products', JSON.stringify(res))
			state.products = res
		},
	},
})

export const { addProducts } = ProductsSlice.actions
export default ProductsSlice.reducer
