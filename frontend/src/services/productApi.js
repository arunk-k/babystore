import { baseUrl } from './baseUrl'
import apiClient from './apiClient'

export const getProductsApi = async () => {
    return await apiClient(`${baseUrl}products`, "GET", {"Content-Type": "application/json"}, "")
}

export const addProductApi = async (data) => {
    return await apiClient(`${baseUrl}products`, "POST", {"Content-Type": "application/json"}, data)
}

export const updateProductApi = async (id, data) => {
    return await apiClient(`${baseUrl}products/${id}`, "PUT", {"Content-Type": "application/json"}, data)
}

export const deleteProductApi = async (id) => {
    return await apiClient(`${baseUrl}products/${id}`, "DELETE", "")
}
