interface CheckoutModalProps {
  onCancel: () => void
  onSubmit: () => void
}

export function CheckoutModal({ onCancel, onSubmit }: CheckoutModalProps) {
  return (
    <div className="modal-backdrop" role="presentation">
      <div className="modal" role="dialog" aria-modal="true" aria-label="Checkout dialog">
        <h3>Checkout</h3>
        <p>Ready to complete your order?</p>
        <div className="modal-actions">
          <button onClick={onCancel}>Cancel</button>
          <button onClick={onSubmit}>Submit order</button>
        </div>
      </div>
    </div>
  )
}

