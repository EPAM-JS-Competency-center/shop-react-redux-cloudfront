import { Product } from "~/models/Product";

export type CartItem = {
  product: Product;
  count: number;
};

export type CartResponseItem = {
  id: string;
  product_id: string;
  count: number;
  price?: number | string;
};
