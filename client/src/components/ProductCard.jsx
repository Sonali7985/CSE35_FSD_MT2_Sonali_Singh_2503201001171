import React from 'react';

function ProductCard({ product, onAddToCart, onViewDetails }) {
  return (
    <div className="product-card">
      <div>
        <img
          src={product.thumbnail}
          alt={product.title}
          onClick={() => onViewDetails(product.id)}
        />
        <h3 className="product-title" onClick={() => onViewDetails(product.id)}>
          {product.title}
        </h3>
        <p className="product-price">${product.price}</p>
      </div>

      <div className="card-actions">
        <button className="btn btn-outline" onClick={() => onViewDetails(product.id)}>
          Details
        </button>
        <button className="btn btn-primary" onClick={() => onAddToCart(product.id)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
