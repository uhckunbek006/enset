import { configureStore } from "@reduxjs/toolkit";
import  ProductsSlice  from "./productsSlice";

export const store = configureStore({
	reducer: {
		productsApp: ProductsSlice
	}
})