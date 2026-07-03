export type ApiProduct = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
};

export type StockState = 'available' | 'low' | 'sold-out';

export type ProductVariant = {
  color: string;
  colorName: string;
  size: string;
  stock: number;
};

export type CartItem = {
  lineId: string;
  productId: number;
  title: string;
  image: string;
  color: string;
  colorName: string;
  size: string;
  unitPrice: number;
  originalPrice?: number;
  quantity: number;
  maxQuantity: number;
};
