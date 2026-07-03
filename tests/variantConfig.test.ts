import { canAddVariant, clampQuantity, getStockState } from '../src/data/variantConfig';

describe('variant selector rules', () => {
  it('marks sold-out variants', () => {
    expect(getStockState(0)).toBe('sold-out');
  });

  it('disables add to cart when stock is unavailable or request is in flight', () => {
    expect(canAddVariant(0)).toBe(false);
    expect(canAddVariant(3, true)).toBe(false);
    expect(canAddVariant(3)).toBe(true);
  });

  it('caps quantity at available stock', () => {
    expect(clampQuantity(7, 2)).toBe(2);
    expect(clampQuantity(0, 5)).toBe(1);
    expect(clampQuantity(4, 8)).toBe(4);
  });
});
