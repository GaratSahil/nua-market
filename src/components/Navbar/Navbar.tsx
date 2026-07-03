import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../../stores/CartContext';
import styles from './Navbar.module.scss';

export function Navbar() {
  const { count, openCart } = useCart();

  return (
    <header className={styles.navbar}>
      <Link to="/" className={styles.brand}>
        Nua Market
      </Link>

      <button className={styles.cartButton} type="button" onClick={openCart} aria-label="Open cart">
        <ShoppingBag size={22} aria-hidden="true" />
        {count > 0 && <span className={styles.badge}>{count}</span>}
      </button>
    </header>
  );
}
