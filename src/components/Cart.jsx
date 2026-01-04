import React from 'react';

export default function Cart({ cart, updateQty, remove }) {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="cart-sidebar">
      <h3>Your Cart ({cart.length})</h3>
      
      {cart.length === 0 ? (
        <p className="empty-msg">Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-items-container">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.title}</h4>
                  <p className="cart-item-price">${item.price}</p>
                  
                  {/* STOCK WARNING MESSAGE */}
                  {item.quantity === item.stock && (
                    <p className="stock-limit-msg">
                      ⚠️ Maximum stock limit reached
                    </p>
                  )}
                </div>

                <div className="cart-controls">
                  <div className="qty-controls">
                    <button 
                      className="qty-btn" 
                      onClick={() => updateQty(item.id, -1)}
                    >-</button>
                    
                    <span className="qty-number">{item.quantity}</span>
                    
                    <button 
                      className="qty-btn" 
                      onClick={() => updateQty(item.id, 1)}
                      disabled={item.quantity === item.stock}
                    >+</button>
                  </div>
                  
                  <button 
                    className="remove-item-btn" 
                    onClick={() => remove(item.id)}
                    title="Remove item"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="total-section">
            <div className="total-row">
              <span>Total Amount:</span>
              <span className="total-price">${total.toFixed(2)}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}