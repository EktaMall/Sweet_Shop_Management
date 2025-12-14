import { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { sweetService } from '../services/api';
import './Cart.css';

interface CartProps {
  onClose: () => void;
  onPurchaseComplete: () => void;
}

export default function Cart({ onClose, onPurchaseComplete }: CartProps) {
  const { cartItems, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      setError('Cart is empty');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Purchase each item in the cart
      for (const item of cartItems) {
        await sweetService.purchase(item.sweet.id, item.quantity);
      }

      // Clear cart after successful purchase
      clearCart();
      onPurchaseComplete();
      onClose();
    } catch (err: any) {
      console.error('Checkout error:', err);
      const errorMessage = err.response?.data?.error || 'Checkout failed';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (sweetId: number, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(sweetId);
    } else {
      updateQuantity(sweetId, newQuantity);
    }
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-content" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button onClick={onClose} className="cart-close">×</button>
        </div>

        <div className="cart-body">
          {error && <div className="cart-error">{error}</div>}

          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty</p>
              <button onClick={onClose} className="btn-continue-shopping">
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map((item) => (
                  <div key={item.sweet.id} className="cart-item">
                    <div className="cart-item-info">
                      <h3>{item.sweet.name}</h3>
                      <p className="cart-item-category">{item.sweet.category}</p>
                      <p className="cart-item-price">${Number(item.sweet.price).toFixed(2)} each</p>
                    </div>
                    <div className="cart-item-controls">
                      <div className="quantity-controls">
                        <button
                          onClick={() => handleQuantityChange(item.sweet.id, item.quantity - 1)}
                          className="quantity-btn"
                          disabled={loading}
                        >
                          −
                        </button>
                        <span className="quantity-value">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityChange(item.sweet.id, item.quantity + 1)}
                          className="quantity-btn"
                          disabled={loading || item.quantity >= item.sweet.quantity}
                          title={item.quantity >= item.sweet.quantity ? 'Maximum available quantity reached' : ''}
                        >
                          +
                        </button>
                      </div>
                      {item.quantity >= item.sweet.quantity && (
                        <p className="cart-item-warning" style={{ fontSize: '12px', color: '#ff9800', margin: '5px 0 0 0' }}>
                          Max available
                        </p>
                      )}
                      <p className="cart-item-total">
                        ${(Number(item.sweet.price) * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.sweet.id)}
                        className="btn-remove"
                        disabled={loading}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <div className="cart-total">
                  <strong>Total: ${getTotalPrice().toFixed(2)}</strong>
                </div>
                <div className="cart-actions">
                  <button onClick={clearCart} className="btn-clear-cart" disabled={loading}>
                    Clear Cart
                  </button>
                  <button
                    onClick={handleCheckout}
                    className="btn-checkout"
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : 'Checkout'}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

