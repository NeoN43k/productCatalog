import { Card, Input, Modal } from "antd"
import type { TypeProduct } from "./types/products"
import { useState } from "react"

const products: TypeProduct[] = [
  {
    id: 1,
    title: "Смарт-часы X100",
    price: 7490,
    category: "Гаджеты",
    image: "https://picsum.photos/id/1/600/600",
    description: "Водонепроницаемые, GPS, 7-дневный аккумулятор",
  },
  {
    id: 2,
    title: "Беспроводные наушники AirBeat",
    price: 4990,
    category: "Аудио",
    image: "https://picsum.photos/id/2/600/600",
    description: "Активное шумоподавление, 30 часов работы, чехол в комплекте",
  },
]

export default function App() {
  const [query, setQuery] = useState("")
  const [selectedProduct, setSelectedProduct] = useState<TypeProduct | null>(
    null,
  )
  const normalizedQuery = query.trim().toLowerCase()
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(normalizedQuery),
  )

  function renderResult() {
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
      <Modal
        open={selectedProduct != null}
        title={selectedProduct?.title}
        onCancel={() => setSelectedProduct(null)}
      ></Modal>
      {}
    </div>
  )
}
