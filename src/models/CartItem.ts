import { Product } from "~/models/Product";

// Shape returned by the Cart Service API (TypeORM entity)
export type RawCartItem = {
  cart_id: string;
  product_id: string;
  count: number;
};

// Shape used throughout the frontend
export type CartItem = {
  product: Product;
  count: number;
};
