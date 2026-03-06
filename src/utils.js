import { BASE_URL, HTTP_METHODS } from "./constants"

export const generateURL = (endpoint, queryParams) => {
    let url = new URL(endpoint, BASE_URL);
    if (queryParams) {
        Object.entries(queryParams).map(([key, value]) => {
            url.searchParams.append(key, value);
        })
    }
    return url;
}

// export const httpRequest = (method = HTTP_METHODS.GET, body, headers) => {

//     fetch(url, {
//         method,
//     })
// }