import { ApiError, ActionResponse } from "@/types";
import { Subscription, ProductType, ProductDetails } from "@/types";
import {
  getSubscription,
  getUsage,
  createCheckoutSession,
  getPlans,
} from "@/services";
import { UsageResponse } from "@/types";

/**
 * Get current user's subscription
 */
export async function getSubscriptionAction(): Promise<ActionResponse<{ subscription: Subscription }>> {
  try {
    const response = await getSubscription();
    const subscription: Subscription = {
      id: response.id,
      plan: response.plan,
      isActive: response.is_active ?? false,
      stripeCustomerId: response.stripe_customer_id,
      messageCredits: response.message_credits ?? 0,
      unlimitedUntil: response.unlimited_until ?? null,
      createdAt: response.created_at,
      updatedAt: response.updated_at,
    };

    return {
      success: true,
      data: { subscription },
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        success: false,
        error: error.message,
        status: error.status,
      };
    }

    return {
      success: false,
      error: "Failed to fetch subscription",
    };
  }
}

/**
 * Get current user's message usage statistics
 */
export async function getUsageAction(): Promise<ActionResponse<{ usage: UsageResponse }>> {
  try {
    const usage = await getUsage();

    return {
      success: true,
      data: { usage },
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        success: false,
        error: error.message,
        status: error.status,
      };
    }

    return {
      success: false,
      error: "Failed to fetch usage statistics",
    };
  }
}

/**
 * Create a checkout session for purchasing a product
 */
export async function createCheckoutSessionAction(
  product: ProductType
): Promise<ActionResponse<{ checkoutUrl: string; sessionId: string }>> {
  try {
    const request = {
      product,
      success_url: `${window.location.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${window.location.origin}/checkout/cancel`,
    };

    const response = await createCheckoutSession(request);

    return {
      success: true,
      data: {
        checkoutUrl: response.checkout_url,
        sessionId: response.session_id,
      },
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        success: false,
        error: error.message,
        status: error.status,
      };
    }

    return {
      success: false,
      error: "Failed to create checkout session",
    };
  }
}

/**
 * Get all available products for purchase
 */
export async function getPlansAction(): Promise<ActionResponse<{ products: ProductDetails[] }>> {
  try {
    const response = await getPlans();

    return {
      success: true,
      data: { products: response.products },
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        success: false,
        error: error.message,
        status: error.status,
      };
    }

    return {
      success: false,
      error: "Failed to fetch available products",
    };
  }
}
