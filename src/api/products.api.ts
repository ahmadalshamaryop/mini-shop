import type { CategoryI } from "../interfaces/categories.interface";
import type { ProductI } from "../interfaces/product.interface";

export interface ProductsResponse {
  products: ProductI[];
  total: number;
}

const URL = "https://dummyjson.com";

export async function getProducts(
  search: string,
  page: number,
  limit: number,
  signal?: AbortSignal,
  category = "",
): Promise<ProductsResponse> {
  const skip = (page - 1) * limit;

  let base = `${URL}/products?`;

  if (category) {
    base = `${URL}/products/category/${encodeURIComponent(category)}?`;
  } else if (search) {
    base = `${URL}/products/search?q=${encodeURIComponent(search)}&`;
  }

  const response = await fetch(`${base}limit=${limit}&skip=${skip}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

export async function getCategories(
  signal?: AbortSignal,
): Promise<CategoryI[]> {
  const res = await fetch(`${URL}/products/categories`, { signal });

  if (!res.ok) throw new Error("Failed to load categories");

  return res.json();
}
