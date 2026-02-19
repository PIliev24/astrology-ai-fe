import { api } from "./api-client";
import { SubscriptionResponse, UsageResponse, CheckoutRequest, CheckoutResponse, ProductsListResponse } from "@/types";
import { ENDPOINTS } from "@/constants";

export async function getSubscription(): Promise<SubscriptionResponse> {
  return api.get<SubscriptionResponse>(ENDPOINTS.SUBSCRIPTIONS.ME);
}

export async function getUsage(): Promise<UsageResponse> {
  return api.get<UsageResponse>(ENDPOINTS.SUBSCRIPTIONS.USAGE);
}

export async function createCheckoutSession(request: CheckoutRequest): Promise<CheckoutResponse> {
  return api.post<CheckoutResponse>(ENDPOINTS.SUBSCRIPTIONS.CHECKOUT, request);
}

export async function getPlans(): Promise<ProductsListResponse> {
  return api.get<ProductsListResponse>(ENDPOINTS.SUBSCRIPTIONS.PLANS);
}
