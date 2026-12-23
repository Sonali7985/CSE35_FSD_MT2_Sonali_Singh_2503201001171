import React from 'react';

function CartDrawer({
  isOpen,
  onClose,
  cart,
  summary,
  onUpdateQty,
  onRemoveItem,
  onClearCart
}) {
  if (!isOpen) return null;

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>Your Cart</h2>
          <button className="btn btn-outline" onClick={onClose}>Close</button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <p className="status-msg">Your cart is empty.</p>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.thumbnail} alt={item.title} />
                <div className="cart-item-info">
                  <strong>{item.title}</strong>
                  <p>${item.price}</p>
                  <div className="qty-controls">
                    <button
                      className="btn btn-outline"
                      onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="btn btn-outline"
                      onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                    <button
                      className="btn btn-danger"
                      style={{ marginLeft: 'auto', padding: '0.2rem 0.6rem' }}
                      onClick={() => onRemoveItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="drawer-footer">
          <div className="summary-row">
            <span>Total Items:</span>
            <span>{summary.totalItems}</span>
          </div>
          <div className="summary-row">
            <span>Total Price:</span>
            <span>${summary.totalPrice}</span>
          </div>
          {cart.length > 0 && (
            <button
              className="btn btn-danger"
              style={{ width: '100%', marginTop: '0.75rem' }}
              onClick={onClearCart}
            >
              Clear Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default CartDrawer;
