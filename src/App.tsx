import { Card, Input, Modal, Button, message } from "antd"
import type { TypeProduct } from "./types/products"
import { useState, useEffect } from "react"

export default function App() {
  type TypeCatalogState =
    | { status: "loading" }
    | { status: "error" }
    | { status: "success"; products: TypeProduct[] }

  const [query, setQuery] = useState("")
  const [selectedProduct, setSelectedProduct] = useState<TypeProduct | null>(
    null,
  )
  const [catalog, setCatalog] = useState<TypeCatalogState>({
    status: "loading",
  })
  const normalizedQuery = query.trim().toLowerCase()

  const [messageApi, contextHolder] = message.useMessage()

  useEffect(() => {
    if (catalog.status !== "loading") {
      return
    }
    async function loadProducts() {
      const response = await fetch("/products.json")

      if (!response.ok) {
        throw new Error(`Ошибка загрузки: ${response.status}`)
      }

      const loadedProducts = await response.json()
      setCatalog({ status: "success", products: loadedProducts })
    }
    loadProducts().catch(() => {
      setCatalog({ status: "error" })
    })
  }, [catalog.status])

  function showMessageNotice() {
    console.log(messageApi.info("Товар выбран"))
  }

  function renderResult() {
    if (catalog.status === "loading") {
      return <p>Загрузка товаров...</p>
    }
    if (catalog.status === "error") {
      return (
        <>
          <p>Не удалось загрузить товары</p>
          <Button
            onClick={() => {
              setCatalog({ status: "loading" })
            }}
          >
            Повторить
          </Button>
        </>
      )
    }
    const filteredProducts = catalog.products.filter((product) =>
      product.title.toLowerCase().includes(normalizedQuery),
    )

    if (filteredProducts.length === 0) {
      return <p>Ничего не найдено</p>
    }

    return filteredProducts.map((product) => {
      return (
        <Card
          key={product.id}
          title={product.title}
          style={{ width: "100%", maxWidth: 350 }}
          cover={
            <img
              src={product.image}
              alt=""
              style={{ width: "100%", height: 150, objectFit: "cover" }}
            />
          }
          onClick={() => setSelectedProduct(product)}
        >
          <p>Цена товара {product.price}</p>
        </Card>
      )
    })
  }

  return (
    <div>
      <Input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      ></Input>
      {renderResult()}
      {contextHolder}
      <Modal
        open={selectedProduct != null}
        title={selectedProduct?.title}
        onCancel={() => setSelectedProduct(null)}
        footer={false}
      >
        {selectedProduct != null && (
          <>
            <img
              src={selectedProduct?.image}
              alt=""
              style={{ width: "100%", height: 150, objectFit: "cover" }}
            />
            <p>{selectedProduct?.description}</p>
            <p>{selectedProduct?.price}Р</p>

            <Button
              onClick={showMessageNotice}
              style={{ display: "flex", justifyContent: "end" }}
            >
              Купить
            </Button>
          </>
        )}
      </Modal>
      {}
    </div>
  )
}
