import raw from "@/data/catalog.json";
export type AddonReference = { id: string; limit: number; isRequired: boolean };
export type Variation = {
  name: string;
  price: number;
  isAvailable?: boolean;
  addOnsIds?: AddonReference[];
  SKU?: string;
};
export type Option = {
  title: string;
  isRequired?: boolean;
  isMultiSelectable?: boolean;
  variations: Variation[];
};
export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  options: Option[];
  addOnsIds?: AddonReference[];
};
export type Category = {
  id: string;
  name: string;
  image: string;
  priority: number;
  products: Product[];
};
export const categories = (raw as Category[]).filter((c) => c.products.length);
export const products = categories
  .flatMap((c) => c.products)
  .filter((p, i, a) => a.findIndex((x) => x.id === p.id) === i);
export const money = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;
export const asset = (name: string) => `/assets/${name}`;
