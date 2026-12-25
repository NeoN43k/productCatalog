import { Button, Modal } from "antd"
import { formatPrice } from "./formatPrice"
import type { TypeProduct } from "./types/products"

export type CartItem = {
  product: TypeProduct
  quantity: number
}

type CartModalProps = {
  open: boolean
  items: CartItem[]
  onClose: () => void
  onRemove: (productId: number) => void
}

export default function CartModal({
  open,
  items,
  onClose,
  onRemove,
}: CartModalProps) {
  const total = items.reduce(
    (sum, { product, quantity }) => sum + product.price * quantity,
    0,
  )

  return (
    <Modal centered open={open} title="Корзина" onCancel={onClose} footer={null}>
      {items.length === 0 ? (
        <p className="catalog-state" role="status">Корзина пуста</p>
      ) : (
        <>
          <ul className="cart-items">
            {items.map(({ product, quantity }) => (
              <li className="cart-item" key={product.id}>
                <div>
                  <strong>{product.title}</strong>
                  <p className="cart-item-quantity">
                    {quantity} шт. × {formatPrice(product.price)}
                  </p>
                </div>
                <Button
                  type="text"
                  danger
                  aria-label={`Удалить из корзины ${product.title}`}
                  onClick={() => onRemove(product.id)}
                >
                  Удалить
                </Button>
              </li>
            ))}
          </ul>
          <p className="product-price cart-total" aria-live="polite">
            Итого: {formatPrice(total)}
          </p>
        </>
      )}
    </Modal>
  )
}
