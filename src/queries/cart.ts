import axios, { AxiosError } from "axios";
import React from "react";
import { useQuery, useQueryClient, useMutation } from "react-query";
import API_PATHS from "~/constants/apiPaths";
import { CartItem, RawCartItem } from "~/models/CartItem";
import { AvailableProduct } from "~/models/Product";

export function useCart() {
  return useQuery<CartItem[], AxiosError>("cart", async () => {
    const token = localStorage.getItem("authorization_token");

    // 1. Fetch raw cart items from the Cart Service
    const cartRes = await axios.get<RawCartItem[]>(
      `${API_PATHS.cart}/api/profile/cart`,
      {
        headers: { Authorization: `Basic ${token}` },
      }
    );

    const rawItems = cartRes.data;
    if (!rawItems || rawItems.length === 0) return [];

    // 2. Fetch all available products to enrich cart items with full details
    const productsRes = await axios.get<AvailableProduct[]>(
      `${API_PATHS.bff}/products`
    );
    const productsMap = Object.fromEntries(
      productsRes.data.map((p) => [p.id, p])
    );

    // 3. Map raw items to frontend CartItem shape
    return rawItems
      .filter((item) => productsMap[item.product_id])
      .map((item) => ({
        product: productsMap[item.product_id],
        count: item.count,
      }));
  });
}

export function useCartData() {
  const queryClient = useQueryClient();
  return queryClient.getQueryData<CartItem[]>("cart");
}

export function useInvalidateCart() {
  const queryClient = useQueryClient();
  return React.useCallback(
    () => queryClient.invalidateQueries("cart", { exact: true }),
    []
  );
}

export function useUpsertCart() {
  return useMutation((values: CartItem) =>
    axios.put<CartItem[]>(`${API_PATHS.cart}/api/profile/cart`, values, {
      headers: {
        Authorization: `Basic ${localStorage.getItem("authorization_token")}`,
      },
    })
  );
}

export function useClearCart() {
  return useMutation(() =>
    axios.delete(`${API_PATHS.cart}/api/profile/cart`, {
      headers: {
        Authorization: `Basic ${localStorage.getItem("authorization_token")}`,
      },
    })
  );
}
