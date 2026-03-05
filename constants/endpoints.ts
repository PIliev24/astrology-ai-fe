export const ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    SIGNUP: "/auth/signup",
    REFRESH: "/auth/refresh",
    LOGOUT: "/auth/logout",
    ME: "/auth/me",
  },
  BIRTH_CHART: {
    BASE: "/astrology/birth-chart",
    BY_ID: (id: string) => `/astrology/birth-chart/${id}`,
  },
  WEBSOCKET: {
    CHAT: "/ws/chat",
  },
  CONVERSATIONS: {
    BASE: "/conversations",
    BY_ID: (id: string) => `/conversations/${id}`,
    BY_CHART: (chartId: string) => `/conversations/by-chart/${chartId}`,
  },
  SUBSCRIPTIONS: {
    ME: "/subscriptions/me",
    CHECKOUT: "/subscriptions/checkout",
    USAGE: "/subscriptions/usage",
    PLANS: "/subscriptions/plans",
  },
  WEBHOOKS: {
    STRIPE: "/webhooks/stripe",
  },
  REFERRALS: {
    MY_LINK: "/referrals/my-link",
    CHECK: (code: string) => `/referrals/check/${code}`,
    COMPLETE: "/referrals/complete",
  },
} as const;
