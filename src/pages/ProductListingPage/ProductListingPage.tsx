import { ProductCard } from '../../components/ProductCard/ProductCard';
import { useProducts } from '../../hooks/useProducts';
import styles from './ProductListingPage.module.scss';

export function ProductListingPage() {
  const { data: products, loading, error } = useProducts();

  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <p>Curated essentials</p>
        <h1>Shop the latest picks</h1>
      </div>

      {loading && (
        <div className={styles.grid} aria-label="Loading products">
          {Array.from({ length: 8 }).map((_, index) => (
            <div className={styles.skeleton} key={index} />
          ))}
        </div>
      )}

      {error && (
        <div className={styles.notice} role="alert">
          {error}
        </div>
      )}

      {products && (
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      )}
    </section>
  );
}
