// Curated Unsplash image mapping for ROYALE CLOTHING (Req 2.5).
//
// Each supported ProductType maps to a small set of verified, stable Unsplash
// CDN photo IDs that depict that garment category, so every product renders an
// image that visually matches its name/type. Products reference these arrays to
// build a 2-3 image gallery.
//
// URL format: https://images.unsplash.com/photo-<id>?auto=format&fit=crop&w=800&q=80

import type { ProductType } from '@/types';

/** Build a sized, format-optimized Unsplash CDN URL from a bare photo id. */
export const img = (id: string): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

/**
 * ProductType -> ordered list of Unsplash photo URLs depicting that garment.
 * Curated so the rendered image matches the product type (hoodie photo for
 * hoodies, sneaker photo for sneakers, dress photo for dresses, etc).
 */
export const IMAGES: Record<ProductType, string[]> = {
  'Oversized T-shirts': [
    img('1521572163474-6864f9cf17ab'),
    img('1576566588028-4147f3842f27'),
    img('1503341504253-dff4815485f1'),
    img('1622445275576-721325763afe'),
  ],
  Hoodies: [
    img('1556821840-3a63f95609a7'),
    img('1565693413579-8a73ffa8de15'),
    img('1542406775-ade58c52d2e4'),
    img('1611911813383-67769b37a149'),
  ],
  Shirts: [
    img('1602810318383-e386cc2a3ccf'),
    img('1596755094514-f87e34085b2c'),
    img('1564584217132-2271feaeb3c5'),
    img('1620012253295-c15cc3e65df4'),
  ],
  Jackets: [
    img('1551028719-00167b16eac5'),
    img('1520975954732-35dd22299614'),
    img('1559551409-dadc959f76b8'),
    img('1544022613-e87ca75a784a'),
  ],
  Sneakers: [
    img('1542291026-7eec264c27ff'),
    img('1606107557195-0e29a4b5b4aa'),
    img('1595950653106-6c9ebd614d3a'),
    img('1460353581641-37baddab0fa2'),
  ],
  'Cargo Pants': [
    img('1624378439575-d8705ad7ae80'),
    img('1473966968600-fa801b869a1a'),
    img('1594633312681-425c7b97ccd1'),
  ],
  Jeans: [
    img('1542272604-787c3835535d'),
    img('1541099649105-f69ad21f3246'),
    img('1604176354204-9268737828e4'),
    img('1475178626620-a4d074967452'),
  ],
  'Ethnic Wear': [
    img('1610030469983-98e550d6193c'),
    img('1583391733956-6c78276477e2'),
    img('1597983073493-88cd35cf93b0'),
  ],
  Dresses: [
    img('1595777457583-95e059d581b8'),
    img('1572804013309-59a88b7e92f1'),
    img('1566174053879-31528523f8ae'),
    img('1515372039744-b8f02a3ae446'),
  ],
  'Kids Wear': [
    img('1519238263530-99bdd11df2ea'),
    img('1503944583220-79d8926ad5e2'),
    img('1622290291468-a28f7a7dc6a8'),
    img('1471286174890-9c112ffca5b4'),
  ],
  Streetwear: [
    img('1523398002811-999ca8dec234'),
    img('1509631179647-0177331693ae'),
    img('1552374196-c4e7ffc6e126'),
    img('1492447166138-50c3889fccb1'),
  ],
};

/**
 * Return a gallery slice (2-3 images) for a product type, rotated by an index
 * so neighbouring products of the same type don't all lead with the same photo.
 */
export const galleryFor = (type: ProductType, seed = 0): string[] => {
  const pool = IMAGES[type];
  const start = pool.length ? seed % pool.length : 0;
  const rotated = [...pool.slice(start), ...pool.slice(0, start)];
  return rotated.slice(0, Math.min(3, rotated.length));
};
