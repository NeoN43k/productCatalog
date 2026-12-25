import { Card, Input, Modal, Button, message } from "antd"
import type { TypeProduct } from "./types/products"
import { useState, useEffect } from "react"
import CartModal, { type CartItem } from "./CartModal"
import ProductImage from "./ProductImage"
import { formatPrice } from "./formatPrice"
import { fetchProducts } from "./products"
import "./App.css"

type TypeCatalogState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "success"; products: TypeProduct[] }

export default function App() {
  const [query, setQuery] = useState("")
  const [selectedProduct, setSelectedProduct] = useState<TypeProduct | null>(
    null,
  )
  const [catalog, setCatalog] = useState<TypeCatalogState>({
    status: "loading",
  })
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0)
  const normalizedQuery = query.trim().toLowerCase()

  const [messageApi, contextHolder] = message.useMessage({ maxCount: 1 })

  useEffect(() => {
    if (catalog.status !== "loading") {
      return
    }

    let isCurrentRequest = true

    fetchProducts()
      .then((products) => {
        if (isCurrentRequest) {
          setCatalog({ status: "success", products })
        }
      })
      .catch(() => {
        if (isCurrentRequest) {
          setCatalog({ status: "error" })
        }
      })

    return () => {
      isCurrentRequest = false
    }
  }, [catalog.status])

  function addToCart(product: TypeProduct) {
    setCart((items) => {
      if (!items.some((item) => item.product.id === product.id)) {
        return [...items, { product, quantity: 1 }]
      }

      return items.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      )
    })
    messageApi.success(`Добавлено в корзину: ${product.title}`)
  }

  function removeFromCart(productId: number) {
    setCart((items) => items.filter((item) => item.product.id !== productId))
  }

  function renderResult() {
    if (catalog.status === "loading") {
      return (
        <p className="catalog-state" role="status">
          Загрузка товаров...
        </p>
      )
    }
    if (catalog.status === "error") {
      return (
        <div className="catalog-state">
          <p role="alert">Не удалось загрузить товары</p>
          <Button
            onClick={() => {
              setCatalog({ status: "loading" })
            }}
          >
            Повторить
          </Button>
        </div>
      )
    }
    const filteredProducts = catalog.products.filter((product) =>
      product.title.toLowerCase().includes(normalizedQuery),
    )

    if (filteredProducts.length === 0) {
      return (
        <p className="catalog-state" role="status">
          Ничего не найдено
        </p>
      )
    }

    return (
      <div className="product-grid">
        {filteredProducts.map((product) => {
          return (
            <Card
              className="product-card"
              key={product.id}
              title={product.title}
              cover={
                <ProductImage className="product-image" src={product.image} />
              }
            >
              <div className="product-card-actions">
                <p className="product-price">{formatPrice(product.price)}</p>
                <Button
                  className="product-card-trigger"
                  aria-label={`Подробнее о товаре ${product.title}`}
                  onClick={() => setSelectedProduct(product)}
                >
                  Подробнее
                </Button>
              </div>
            </Card>
          )
        })}
      </div>
    )
  }

  return (
    <main className="catalog-page">
      <header className="catalog-header">
        <h1>Веб каталог</h1>
        <div className="catalog-controls">
          <Input
            className="catalog-search"
            size="large"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Поиск по названию товара"
            placeholder="Введите название товара"
          />
          <Button
            className="catalog-cart-button"
            size="large"
            onClick={() => setCartOpen(true)}
          >
            Корзина ({cartCount})
          </Button>
        </div>
      </header>
      {renderResult()}
      {contextHolder}
      <Modal
        centered
        open={selectedProduct !== null}
        title={selectedProduct?.title}
        onCancel={() => setSelectedProduct(null)}
        footer={
          selectedProduct !== null && (
            <div className="product-modal-actions">
              <Button type="primary" onClick={() => addToCart(selectedProduct)}>
                Купить
              </Button>
            </div>
          )
        }
      >
        {selectedProduct !== null && (
          <div className="product-modal-details">
            <ProductImage
              className="product-modal-image"
              src={selectedProduct.image}
            />
            <p className="product-description">{selectedProduct.description}</p>
            <p className="product-price">
              {formatPrice(selectedProduct.price)}
            </p>
          </div>
        )}
      </Modal>
      <CartModal
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
      />
    </main>
  )
}
