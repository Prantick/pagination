export const ProductsResponseModel = (productResponseData) => {
    const { pagination, data } = productResponseData;
    const { total } = pagination;
    return {
        data,
        total
    }
}

export const ProductListDataModel = (productList) => {
    if (Array.isArray(productList)) {
        return productList.map((product) => {
            const { id, title, price, description, category, brand, stock, image, specs, rating } = product
            return {
                id, title, price, description, category, brand, stock, image, specs, rating
            }
        })
    }
    return [];
}

export const ProductModel = (product) => {
    const { id, title, price, description, category, brand, stock, image, specs, rating } = product
    return {
        id, title, price, description, category, brand, stock, image, specs, rating
    }
}