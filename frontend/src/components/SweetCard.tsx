import { useState } from 'react';
import { Sweet } from '../types';
import { useCart } from '../contexts/CartContext';
import './SweetCard.css';

interface SweetCardProps {
  sweet: Sweet;
  isAdmin: boolean;
  onPurchase: (id: number) => void;
  onDelete: (id: number) => void;
  onRestock: (id: number, quantity: number) => void;
  onUpdate: (id: number, data: any) => void;
  showAddToCart?: boolean;
}

export default function SweetCard({
  sweet,
  isAdmin,
  onPurchase,
  onDelete,
  onRestock,
  onUpdate,
  showAddToCart = false,
}: SweetCardProps) {
  const { addToCart, isInCart, getCartQuantity } = useCart();
  const cartQuantity = getCartQuantity(sweet.id);
  const availableQuantity = sweet.quantity - cartQuantity;
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: sweet.name,
    category: sweet.category,
    price: Number(sweet.price).toString(),
    quantity: sweet.quantity.toString(),
  });
  const [restockQuantity, setRestockQuantity] = useState('10');

  const handleUpdate = () => {
    onUpdate(sweet.id, {
      name: editData.name,
      category: editData.category,
      price: parseFloat(editData.price),
      quantity: parseInt(editData.quantity),
    });
    setIsEditing(false);
  };

  const handleRestock = () => {
    const quantity = parseInt(restockQuantity);
    if (quantity > 0) {
      onRestock(sweet.id, quantity);
      setRestockQuantity('10');
    }
  };

  return (
    <div className="sweet-card">
      {isEditing ? (
        <div className="edit-form">
          <input
            type="text"
            value={editData.name}
            onChange={(e) => setEditData({ ...editData, name: e.target.value })}
            className="edit-input"
          />
          <input
            type="text"
            value={editData.category}
            onChange={(e) => setEditData({ ...editData, category: e.target.value })}
            className="edit-input"
          />
          <input
            type="number"
            step="0.01"
            value={editData.price}
            onChange={(e) => setEditData({ ...editData, price: e.target.value })}
            className="edit-input"
          />
          <input
            type="number"
            value={editData.quantity}
            onChange={(e) => setEditData({ ...editData, quantity: e.target.value })}
            className="edit-input"
          />
          <div className="edit-actions">
            <button onClick={handleUpdate} className="btn-save">
              Save
            </button>
            <button onClick={() => setIsEditing(false)} className="btn-cancel">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="sweet-header">
            <h3>{sweet.name}</h3>
            <span className="sweet-category">{sweet.category}</span>
          </div>
          <div className="sweet-details">
            <div className="sweet-price">${Number(sweet.price).toFixed(2)}</div>
            <div className={`sweet-quantity ${availableQuantity === 0 ? 'out-of-stock' : ''}`}>
              {availableQuantity === 0 ? (
                'Out of Stock'
              ) : showAddToCart && cartQuantity > 0 ? (
                `Stock: ${availableQuantity} (${cartQuantity} in cart)`
              ) : (
                `Stock: ${sweet.quantity}`
              )}
            </div>
          </div>
          <div className="sweet-actions">
            {showAddToCart ? (
              <button
                onClick={() => addToCart(sweet, 1)}
                disabled={availableQuantity === 0}
                className={isInCart(sweet.id) ? "btn-in-cart" : "btn-purchase"}
              >
                {isInCart(sweet.id) ? `✓ In Cart (${cartQuantity})` : 'Add to Cart'}
              </button>
            ) : (
              <button
                onClick={() => onPurchase(sweet.id)}
                disabled={sweet.quantity === 0}
                className="btn-purchase"
              >
                Purchase
              </button>
            )}
            {isAdmin && (
              <>
                <button onClick={() => setIsEditing(true)} className="btn-edit">
                  Edit
                </button>
                <button onClick={() => onDelete(sweet.id)} className="btn-delete">
                  Delete
                </button>
              </>
            )}
          </div>
          {isAdmin && (
            <div className="restock-section">
              <input
                type="number"
                min="1"
                value={restockQuantity}
                onChange={(e) => setRestockQuantity(e.target.value)}
                className="restock-input"
                placeholder="Qty"
              />
              <button onClick={handleRestock} className="btn-restock">
                Restock
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

