import type {
  Product,
  Category,
  CatalogQuery,
  FilterState,
  SortKey,
} from '@/types';
import { effectiveUnitPrice } from './price';
import { products } from '@/data/products';

export const inCategory = (p: Product, c: Category): boolean =>
  p.category.includes(c);

export const filterByCategory = (list: Product[], c: Category): Product[] =>
  list.filter((p) => inCategory(p, c));

// Search matches name OR type, case-insensitive.
export const matchesSearch = (p: Product, q: string): boolean => {
  const needle = q.trim().toLowerCase();
  if (needle === '') return true;
  return (
    p.name.toLowerCase().includes(needle) ||
    p.type.toLowerCase().includes(needle)
  );
};

// Type + price filters; effective price used for the range.
export const matchesFilter = (p: Product, f: FilterState): boolean => {
  const typeOk = f.types.length === 0 || f.types.includes(p.type);
  const price = effectiveUnitPrice(p);
  const priceOk = price >= f.minPrice && price <= f.maxPrice;
  return typeOk && priceOk;
};

export const sortProducts = (list: Product[], key: SortKey): Product[] => {
  const arr = [...list];
  switch (key) {
    case 'price-asc':
      return arr.sort((a, b) => effectiveUnitPrice(a) - effectiveUnitPrice(b));
    case 'price-desc':
      return arr.sort((a, b) => effectiveUnitPrice(b) - effectiveUnitPrice(a));
    case 'rating':
      return arr.sort((a, b) => b.rating - a.rating);
    case 'featured':
    default:
      return arr.sort(
        (a, b) => Number(b.trending) - Number(a.trending) || b.rating - a.rating
      );
  }
};

export const runQuery = (catalog: Product[], q: CatalogQuery): Product[] => {
  let list = catalog;
  if (q.category) list = filterByCategory(list, q.category);
  list = list.filter(
    (p) => matchesFilter(p, q.filter) && matchesSearch(p, q.search)
  );
  return sortProducts(list, q.sort);
};

export const page = <T>(
  list: T[],
  pageIndex: number,
  pageSize: number
): T[] => list.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize);

// ---- Selectors used across the app ----
export const getTrending = (limit = 8): Product[] =>
  products.filter((p) => p.trending).slice(0, limit);

export const getOnSale = (limit = 8): Product[] =>
  products.filter((p) => p.onSale).slice(0, limit);

export const getNewArrivals = (limit = 8): Product[] =>
  [...products].reverse().slice(0, limit);

export const getStreetwear = (limit = 8): Product[] =>
  products.filter((p) => p.type === 'Streetwear' || p.trending).slice(0, limit);

export const getFeatured = (limit = 8): Product[] =>
  sortProducts(products, 'rating').slice(0, limit);

export const getSimilar = (product: Product, limit = 4): Product[] =>
  products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.type === product.type ||
          p.category.some((c) => product.category.includes(c)))
    )
    .slice(0, limit);

export const searchCatalog = (q: string): Product[] =>
  products.filter((p) => matchesSearch(p, q));

export const priceBounds = (
  list: Product[]
): { min: number; max: number } => {
  if (list.length === 0) return { min: 0, max: 0 };
  const prices = list.map(effectiveUnitPrice);
  return { min: Math.floor(Math.min(...prices)), max: Math.ceil(Math.max(...prices)) };
};
