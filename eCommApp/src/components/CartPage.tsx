import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { CheckoutModal } from './CheckoutModal'

export function CartPage() {
  const { items, totalPrice, removeFromCart, clearCart } = useCart()
  const [showCheckoutModal, setShowCheckoutModal] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)

  const handleSubmitOrder = () => {
    clearCart()
    setShowCheckoutModal(false)
    setShowConfirmation(true)
  }

  return (
    <section>
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.id}>
                <div>
                  <p>{item.name}</p>
                  <small>
                    Qty: {item.quantity} · ${item.price.toFixed(2)}
                  </small>
                </div>
                <button onClick={() => removeFromCart(item.id)}>Remove one</button>
              </li>
            ))}
          </ul>

          <p className="cart-total">Total: ${totalPrice.toFixed(2)}</p>
          <button onClick={() => setShowCheckoutModal(true)}>Checkout</button>
        </>
      )}

      {showCheckoutModal && (
        <CheckoutModal
          onCancel={() => setShowCheckoutModal(false)}
          onSubmit={handleSubmitOrder}
        />
      )}

      {showConfirmation && (
        <div className="notice" role="status">
          Thank you for your message.
          <button onClick={() => setShowConfirmation(false)}>Continue</button>
        </div>
      )}
    </section>
  )
}

