import type { TypeProduct } from "./types/products"

function isProduct(value: unknown): value is TypeProduct {
  if (value === null || typeof value !== "object") {
    return false
  }

  return (
    "id" in value &&
    typeof value.id === "number" &&
    "title" in value &&
    typeof value.title === "string" &&
    "price" in value &&
    typeof value.price === "number" &&
    "category" in value &&
    typeof value.category === "string" &&
    "image" in value &&
    typeof value.image === "string" &&
    "description" in value &&
    typeof value.description === "string"
  )
}

export async function fetchProducts(): Promise<TypeProduct[]> {
  const response = await fetch("/products.json")

  if (!response.ok) {
    throw new Error(`Ошибка загрузки: HTTP ${response.status}`)
  }

  const products: unknown = await response.json()

  if (!Array.isArray(products) || !products.every(isProduct)) {
    throw new Error("Некорректные данные каталога")
  }

  return products
}
