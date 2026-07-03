import type { ApiProduct, ProductVariant, StockState } from '../types/product';

export const colors = [
  { name: 'Ink', value: '#20242a' },
  { name: 'Moss', value: '#5d7661' },
  { name: 'Clay', value: '#b96b4f' }
];

export const sizes = ['XS', 'S', 'M', 'L', 'XL'];

export function brandForProduct(product: ApiProduct) {
  const words = product.category.split(' ');
  return words.map((word) => word[0]?.toUpperCase() + word.slice(1)).join(' ');
}

export function priceForProduct(product: ApiProduct) {
  const hasSale = product.id % 3 === 0 || product.price > 80;
  return {
    salePrice: hasSale ? Number((product.price * 0.82).toFixed(2)) : product.price,
    originalPrice: hasSale ? product.price : undefined
  };
}

export function variantsForProduct(product: ApiProduct): ProductVariant[] {
  return colors.flatMap((color, colorIndex) =>
    sizes.map((size, sizeIndex) => {
      const seed = (product.id * 17 + colorIndex * 7 + sizeIndex * 5) % 9;
      const stock = seed === 0 ? 0 : seed <= 2 ? seed : seed + 3;

      return {
        color: color.value,
        colorName: color.name,
        size,
        stock
      };
    })
  );
}

export function getStockState(stock: number): StockState {
  if (stock <= 0) return 'sold-out';
  if (stock <= 2) return 'low';
  return 'available';
}

export function canAddVariant(stock: number, isAdding = false) {
  return stock > 0 && !isAdding;
}

export function clampQuantity(quantity: number, stock: number) {
  return Math.max(1, Math.min(Math.max(1, stock), quantity));
}

export function getVariant(product: ApiProduct, colorName?: string | null, size?: string | null) {
  const variants = variantsForProduct(product);
  const requested = variants.find(
    (variant) => variant.colorName === colorName && variant.size === size
  );
  const fallback = variants.find((variant) => variant.stock > 0) ?? variants[0];

  return requested ?? fallback;
}

export function productGallery(product: ApiProduct) {
  return [
    { image: product.image, tone: '#f6f4ef', label: 'Front' },
    { image: product.image, tone: '#edf3f6', label: 'Detail' },
    { image: product.image, tone: '#f4ece8', label: 'Styled' }
  ];
}
