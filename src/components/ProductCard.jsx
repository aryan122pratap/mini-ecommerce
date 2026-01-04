import React from 'react';

const ProductCard = React.memo(({ product, addToCart, isInCart }) => {
  const isOutOfStock = product.stock <= 0;

  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.title} />
      
      {/* Category Tag */}
      <div style={{
        color: 'var(--text-light)', 
        fontSize: '0.75rem', 
        textTransform: 'uppercase', 
        letterSpacing: '0.05em',
        fontWeight: '600'
      }}>
        {product.category}
      </div>

      {/* Product Title */}
      <h4>{product.title}</h4>

      {/* Price Display */}
      <div className="price">${product.price}</div>

      {/* Stock Status Indicator */}
      <p className={`stock ${isOutOfStock ? 'out' : ''}`}>
        {isOutOfStock ? '• Out of Stock' : `• ${product.stock} in stock`}
      </p>

      {/* Action Button */}
      <button 
        className="add-btn"
        disabled={isOutOfStock || isInCart} 
        onClick={() => addToCart(product)}
      >
        {isInCart ? '✓ In Cart' : isOutOfStock ? 'Sold Out' : 'Add to Cart'}
      </button>
    </div>
  );
});

// THIS IS THE CRITICAL LINE YOU NOTICED WAS MISSING:
export default ProductCard;