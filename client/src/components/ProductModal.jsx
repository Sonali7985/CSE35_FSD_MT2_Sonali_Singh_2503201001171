import React from 'react';

function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <img src={product.thumbnail} alt={product.title} />
        <h2>{product.title}</h2>
        <p style={{ color: '#6b7280', margin: '0.5rem 0' }}>{product.brand} • {product.category}</p>
        <p style={{ margin: '0.75rem 0', lineHeight: 1.5 }}>{product.description}</p>
        <p className="product-price">${product.price}</p>

        <div className="card-actions">
          <button
            className="btn btn-primary"
            onClick={() => {
              onAddToCart(product.id);
              onClose();
            }}
          >
            Add to Cart
          </button>
          <button className="btn btn-outline" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
