import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useCart } from '../../stores/CartContext';
import { formatCurrency } from '../../utils/format';
import styles from './CartDrawer.module.scss';

export function CartDrawer() {
  const { items, subtotal, grandTotal, isCartOpen, closeCart, updateQuantity, removeItem } = useCart();

  return (
    <>
      <div
        className={`${styles.overlay} ${isCartOpen ? styles.overlayVisible : ''}`}
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside className={`${styles.drawer} ${isCartOpen ? styles.drawerOpen : ''}`} aria-label="Cart drawer">
        <div className={styles.header}>
          <h2>Cart</h2>
          <button type="button" onClick={closeCart} aria-label="Close cart">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.items}>
          {items.length === 0 ? (
            <p className={styles.empty}>Your cart is empty.</p>
          ) : (
            items.map((item) => (
              <div className={styles.item} key={item.lineId}>
                <div className={styles.thumbnail}>
                  <img src={item.image} alt="" />
                </div>
                <div className={styles.itemBody}>
                  <div className={styles.itemTop}>
                    <h3>{item.title}</h3>
                    <button type="button" onClick={() => removeItem(item.lineId)} aria-label="Remove item">
                      <Trash2 size={17} aria-hidden="true" />
                    </button>
                  </div>
                  <p>
                    {item.colorName} / {item.size}
                  </p>
                  <div className={styles.itemBottom}>
                    <div className={styles.quantity}>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.lineId, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.lineId, item.quantity + 1)}
                        disabled={item.quantity >= item.maxQuantity}
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} aria-hidden="true" />
                      </button>
                    </div>
                    <strong>{formatCurrency(item.unitPrice * item.quantity)}</strong>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className={styles.summary}>
          <div>
            <span>Subtotal</span>
            <strong>{formatCurrency(subtotal)}</strong>
          </div>
          <div>
            <span>Grand total</span>
            <strong>{formatCurrency(grandTotal)}</strong>
          </div>
        </div>
      </aside>
    </>
  );
}
