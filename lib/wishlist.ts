// Toggle membership (involution on membership).
export const toggle = (wishlist: string[], id: string): string[] =>
  wishlist.includes(id)
    ? wishlist.filter((w) => w !== id)
    : [...wishlist, id];

export const has = (wishlist: string[], id: string): boolean =>
  wishlist.includes(id);
