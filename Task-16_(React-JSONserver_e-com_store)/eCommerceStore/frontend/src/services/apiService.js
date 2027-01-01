import axiosService from '../api/axiosService'

// Get all products
export const getAllProductsAPI = async () => {
  return await axiosService("GET", "/products", {})
}

// Get single product
export const getProductAPI = async (id) => {
  return await axiosService("GET", `/products/${id}`, {})
}

// Add product
export const addProductAPI = async (product) => {
  return await axiosService("POST", "/products", product)
}

// Update product
export const updateProductAPI = async (id, product) => {
  return await axiosService("PUT", `/products/${id}`, product)
}

// Delete product
export const deleteProductAPI = async (id) => {
  return await axiosService("DELETE", `/products/${id}`, {})
}

// Get all orders
export const getAllOrdersAPI = async () => {
  return await axiosService("GET", "/orders", {})
}

// Get single order
export const getOrderAPI = async (id) => {
  return await axiosService("GET", `/orders/${id}`, {})
}