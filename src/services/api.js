
const API_URL = "/api/products";

export async function getProducts() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error(`Failed to fetch products: ${response.status}`);
    }

    const data = await response.json();

    return data.products;
}
