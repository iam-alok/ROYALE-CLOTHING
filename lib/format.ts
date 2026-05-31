export const formatPrice = (value: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);

export const discountPercent = (price: number, discount: number): number =>
  price > 0 ? Math.round(((price - discount) / price) * 100) : 0;
