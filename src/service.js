import { API_ENDPOINTS } from "./constants";
import { generateURL } from "./utils"

export const getProductsData = async (limit = 10, page = 1) => {
    const url = generateURL(API_ENDPOINTS.GET_PRODUCTS, {
        page, limit
    })
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(response.status.toString() + ":" + response.statusText);
    }
    return response.json();
}