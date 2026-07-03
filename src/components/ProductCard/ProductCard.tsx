import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { getVariant, priceForProduct } from '../../data/variantConfig';
import { mockAddToCart } from '../../services/products';
import { useCart } from '../../stores/CartContext';
import type { ApiProduct } from '../../types/product';
import { formatCurrency } from '../../utils/format';
import styles from './ProductCard.module.scss';
import { useState } from 'react';

export function ProductCard({ product }: { product: ApiProduct }) {
  const { addItem } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState('');
  const price = priceForProduct(product);
  const variant = getVariant(product);

  async function handleQuickAdd() {
    setError('');
    setIsAdding(true);

    try {
      await mockAddToCart();
      addItem({
        lineId: `${product.id}-${variant.colorName}-${variant.size}`,
        productId: product.id,
        title: product.title,
        image: product.image,
        color: variant.color,
        colorName: variant.colorName,
        size: variant.size,
        unitPrice: price.salePrice,
        originalPrice: price.originalPrice,
        quantity: 1,
        maxQuantity: variant.stock
      });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not add item.');
    } finally {
      setIsAdding(false);
    }
  }

  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.media} aria-label={product.title}>
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>

      <div className={styles.body}>
        <Link to={`/product/${product.id}`} className={styles.title}>
          {product.title}
        </Link>
        <div className={styles.price}>{formatCurrency(price.salePrice)}</div>
        <button className={styles.addButton} type="button" onClick={handleQuickAdd} disabled={isAdding}>
          <Plus size={17} aria-hidden="true" />
          {isAdding ? 'Adding' : 'Quick add'}
        </button>
        {error && <p className={styles.error}>{error}</p>}
      </div>
    </article>
  );
}
