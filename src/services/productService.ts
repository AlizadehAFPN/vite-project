const API_BASE = "https://dummyjson.com";

export async function fetchProducts(page: number) {
  const response = await fetch(
    `${API_BASE}/products?limit=10&skip=${page * 10}`
  );
  return response.json();
}

export async function searchProducts(q: string) {
  const response = await fetch(`${API_BASE}/products/search?q=${q}`);
  return response.json();
}
