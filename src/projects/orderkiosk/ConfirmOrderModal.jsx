function ConfirmOrderModal({
  cart,
  total,
  loading,
  onClose,
  onSubmit,
  onIncrease,
  onDecrease,
  onRemove,
  renderCategoryText,
}) {
  return (
    <div className="confirm-order-overlay">
      <div className="confirm-order-modal">
        <div className="confirm-order-header">
          <div>
            <h2>Confirm Order</h2>
            <p>Review your selected items before submitting.</p>
          </div>

          <button className="modal-close-button" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="confirm-order-body">
          {cart.length === 0 ? (
            <div className="confirm-empty-cart">
              <h3>Your cart is empty.</h3>
              <p>Please add an item first.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div className="confirm-order-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="confirm-item-info">
                  <strong>{item.name}</strong>
                  <p>₱{item.price}</p>
                  <small>{renderCategoryText(item.categories)}</small>

                  <div className="confirm-quantity-controls">
                    <button onClick={() => onDecrease(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => onIncrease(item.id)}>+</button>

                    <button
                      className="confirm-remove-button"
                      onClick={() => onRemove(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <strong className="confirm-subtotal">
                  ₱{item.price * item.quantity}
                </strong>
              </div>
            ))
          )}
        </div>

        <div className="confirm-order-footer">
          <div>
            <span>Total Amount</span>
            <strong>₱{total}</strong>
          </div>

          <button
            className="confirm-submit-button"
            onClick={onSubmit}
            disabled={loading || cart.length === 0}
          >
            {loading ? "Submitting..." : "Submit Order"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmOrderModal;