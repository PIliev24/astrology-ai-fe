import useSWR from "swr";
import { getPlans } from "@/services";
import { ProductsListResponse, ProductDetails, ProductType } from "@/types";
import { HOOK_KEYS } from "@/constants";

export function usePlans() {
  const { data, error, isLoading, mutate } = useSWR<ProductsListResponse>(HOOK_KEYS.PLANS, getPlans, {
    revalidateOnFocus: false,
    revalidateOnReconnect: true,
    dedupingInterval: 60000, // Cache for 1 minute
  });

  return {
    products: data?.products || [],
    isLoading,
    error,
    mutate,
  };
}

export function useProductByType(productType: ProductType | null): ProductDetails | undefined {
  const { products } = usePlans();
  return products.find(product => product.type === productType);
}
