// Plan Types (what the user currently has)
export enum PlanType {
  FREE = "free",
  CREDITS = "credits",
  UNLIMITED = "unlimited",
  LIFETIME = "lifetime",
}

// Product Types (what the user can purchase)
export enum ProductType {
  PACK_10 = "pack_10",
  DAY_1 = "day_1",
  WEEK_1 = "week_1",
  LIFETIME = "lifetime",
}

// API Response format (snake_case) - from backend
export interface SubscriptionResponse {
  id: string;
  plan: PlanType;
  is_active: boolean;
  stripe_customer_id: string;
  message_credits: number;
  unlimited_until: string | null;
  created_at: string;
  updated_at: string;
}

// Internal format (camelCase) for application usage
export interface Subscription {
  id: string;
  plan: PlanType;
  isActive: boolean;
  stripeCustomerId: string;
  messageCredits: number;
  unlimitedUntil: string | null;
  createdAt: string;
  updatedAt: string;
}

// Usage Statistics (matches backend API response)
export interface UsageResponse {
  effective_plan: PlanType;
  message_credits: number;
  unlimited_until: string | null;
  free_messages_used: number;
  free_messages_remaining: number | null;
  window_reset_at: string | null;
}

// Checkout Request
export interface CheckoutRequest {
  product: ProductType;
  success_url?: string;
  cancel_url?: string;
}

// Checkout Response
export interface CheckoutResponse {
  checkout_url: string;
  session_id: string;
}

// Internal format (camelCase)
export interface CheckoutSession {
  checkoutUrl: string;
  sessionId: string;
}

// Product Feature
export interface ProductFeature {
  name: string;
  description?: string;
}

// Product Details (for UI display) - fetched from backend via Stripe API
export interface ProductDetails {
  type: ProductType;
  name: string;
  description: string;
  price: number; // In cents (e.g., 200 = €2.00)
  currency: string;
  features: ProductFeature[];
  stripe_price_id: string | null;
}

// Products List Response from backend
export interface ProductsListResponse {
  products: ProductDetails[];
}

// Error Response for subscription operations
export interface SubscriptionErrorResponse {
  error: string;
  code?: string;
  message?: string;
  details?: Record<string, unknown>;
}
