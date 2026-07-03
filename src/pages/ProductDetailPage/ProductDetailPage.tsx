import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingBag } from 'lucide-react';
import {
  brandForProduct,
  canAddVariant,
  clampQuantity,
  colors,
  getStockState,
  getVariant,
  priceForProduct,
  productGallery,
  sizes,
  variantsForProduct
} from '../../data/variantConfig';
import { useProduct } from '../../hooks/useProducts';
import { mockAddToCart } from '../../services/products';
import { useCart } from '../../stores/CartContext';
import { formatCurrency } from '../../utils/format';
import styles from './ProductDetailPage.module.scss';

export function ProductDetailPage() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: product, loading, error } = useProduct(id);
  const { addItem } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [addError, setAddError] = useState('');

  const selectedColor = searchParams.get('color');
  const selectedSize = searchParams.get('size');
  const variants = useMemo(() => (product ? variantsForProduct(product) : []), [product]);
  const selectedVariant = product ? getVariant(product, selectedColor, selectedSize) : null;
  const price = product ? priceForProduct(product) : null;
  const gallery = product ? productGallery(product) : [];

  useEffect(() => {
    if (!product || !selectedVariant) return;

    if (selectedColor !== selectedVariant.colorName || selectedSize !== selectedVariant.size) {
      setSearchParams(
        {
          color: selectedVariant.colorName,
          size: selectedVariant.size
        },
        { replace: true }
      );
    }
  }, [product, selectedColor, selectedSize, selectedVariant, setSearchParams]);

  useEffect(() => {
    if (selectedVariant) {
      setQuantity((current) => clampQuantity(current, selectedVariant.stock));
      setAddError('');
    }
  }, [selectedVariant]);

  function chooseVariant(colorName: string, size: string) {
    setSearchParams({ color: colorName, size });
  }

  async function handleAddToCart() {
    if (!product || !price || !selectedVariant || !canAddVariant(selectedVariant.stock, isAdding)) return;
    setIsAdding(true);
    setAddError('');

    try {
      await mockAddToCart();
      addItem({
        lineId: `${product.id}-${selectedVariant.colorName}-${selectedVariant.size}`,
        productId: product.id,
        title: product.title,
        image: product.image,
        color: selectedVariant.color,
        colorName: selectedVariant.colorName,
        size: selectedVariant.size,
        unitPrice: price.salePrice,
        originalPrice: price.originalPrice,
        quantity,
        maxQuantity: selectedVariant.stock
      });
    } catch (caught) {
      setAddError(caught instanceof Error ? caught.message : 'Could not add item.');
    } finally {
      setIsAdding(false);
    }
  }

  if (loading) {
    return <div className={styles.status}>Loading product...</div>;
  }

  if (error || !product || !selectedVariant || !price) {
    return (
      <div className={styles.status} role="alert">
        {error ?? 'Product not found.'}
      </div>
    );
  }

  const isSoldOut = !canAddVariant(selectedVariant.stock);

  return (
    <section className={styles.page}>
      <Link to="/" className={styles.backLink}>
        <ArrowLeft size={18} aria-hidden="true" />
        Products
      </Link>

      <div className={styles.layout}>
        <div className={styles.gallery}>
          <div className={styles.primaryImage} style={{ backgroundColor: gallery[activeImage].tone }}>
            <img src={gallery[activeImage].image} alt={product.title} />
          </div>
          <div className={styles.thumbnails} aria-label="Product images">
            {gallery.map((image, index) => (
              <button
                className={index === activeImage ? styles.thumbnailActive : ''}
                key={image.label}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={`Show ${image.label} image`}
              >
                <span style={{ backgroundColor: image.tone }}>
                  <img src={image.image} alt="" />
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.details}>
          <p className={styles.brand}>{brandForProduct(product)}</p>
          <h1>{product.title}</h1>
          <div className={styles.priceRow}>
            <strong>{formatCurrency(price.salePrice)}</strong>
            {price.originalPrice && <span>{formatCurrency(price.originalPrice)}</span>}
          </div>
          <p className={styles.description}>{product.description}</p>

          <div className={styles.optionBlock}>
            <div className={styles.optionHeader}>
              <span>Colour</span>
              <strong>{selectedVariant.colorName}</strong>
            </div>
            <div className={styles.swatches}>
              {colors.map((color) => (
                <button
                  className={color.name === selectedVariant.colorName ? styles.swatchActive : ''}
                  key={color.name}
                  type="button"
                  onClick={() => chooseVariant(color.name, selectedVariant.size)}
                  aria-label={`Choose ${color.name}`}
                  title={color.name}
                >
                  <span style={{ backgroundColor: color.value }} />
                </button>
              ))}
            </div>
          </div>

          <div className={styles.optionBlock}>
            <div className={styles.optionHeader}>
              <span>Size</span>
              <strong>{selectedVariant.size}</strong>
            </div>
            <div className={styles.sizes}>
              {sizes.map((size) => {
                const variant = variants.find(
                  (item) => item.colorName === selectedVariant.colorName && item.size === size
                );
                const stock = variant?.stock ?? 0;
                const state = getStockState(stock);

                return (
                  <button
                    className={size === selectedVariant.size ? styles.sizeActive : ''}
                    data-stock={state}
                    disabled={stock <= 0}
                    key={size}
                    type="button"
                    onClick={() => chooseVariant(selectedVariant.colorName, size)}
                  >
                    <span>{size}</span>
                    <small>{state === 'sold-out' ? 'Sold out' : state === 'low' ? 'Low' : 'In stock'}</small>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.purchaseRow}>
            <div className={styles.quantityPicker}>
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={16} aria-hidden="true" />
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.min(selectedVariant.stock, value + 1))}
                disabled={quantity >= selectedVariant.stock || isSoldOut}
                aria-label="Increase quantity"
              >
                <Plus size={16} aria-hidden="true" />
              </button>
            </div>

            <button
              className={styles.addButton}
              type="button"
              onClick={handleAddToCart}
              disabled={isSoldOut || isAdding}
            >
              <ShoppingBag size={19} aria-hidden="true" />
              {isSoldOut ? 'Sold out' : isAdding ? 'Adding' : 'Add to cart'}
            </button>
          </div>

          {selectedVariant.stock > 0 && selectedVariant.stock <= 2 && (
            <p className={styles.lowStock}>Only {selectedVariant.stock} left in this variant.</p>
          )}
          {addError && <p className={styles.error}>{addError}</p>}
        </div>
      </div>
    </section>
  );
}
