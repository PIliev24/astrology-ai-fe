"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Subscription, PlanType } from "@/types";
import { Check, Sparkles, CreditCard, Infinity, Crown } from "lucide-react";
import { cn } from "@/lib/utils";

interface SubscriptionCardProps {
  subscription: Subscription;
  onBuyMore?: () => void;
  isLoading?: boolean;
}

const planConfig = {
  [PlanType.FREE]: {
    icon: <Sparkles className="h-5 w-5" />,
    label: "Free",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-200 dark:border-blue-800",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  },
  [PlanType.CREDITS]: {
    icon: <CreditCard className="h-5 w-5" />,
    label: "Credits",
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-200 dark:border-amber-800",
    badgeColor: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  },
  [PlanType.UNLIMITED]: {
    icon: <Infinity className="h-5 w-5" />,
    label: "Unlimited",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-200 dark:border-purple-800",
    badgeColor: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  },
  [PlanType.LIFETIME]: {
    icon: <Crown className="h-5 w-5" />,
    label: "Lifetime",
    color: "text-celestial-gold",
    bgColor: "bg-celestial-gold/10",
    borderColor: "border-celestial-gold/30 dark:border-celestial-gold/20",
    badgeColor: "bg-celestial-gold/20 text-celestial-gold dark:bg-celestial-gold/10",
  },
};

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function SubscriptionCard({
  subscription,
  onBuyMore,
  isLoading = false,
}: SubscriptionCardProps) {
  const plan = subscription.plan;
  const config = planConfig[plan];

  return (
    <Card
      className={cn(
        "relative overflow-hidden transition-all duration-300",
        "hover:shadow-lg border-2",
        config.borderColor
      )}
    >
      <div className={cn("absolute inset-0 opacity-5 pointer-events-none", config.bgColor)} />

      <CardHeader className="relative pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={cn("p-2.5 rounded-lg", config.bgColor)}>
              <div className={config.color}>{config.icon}</div>
            </div>
            <div>
              <CardTitle className="text-2xl font-bold">Your Plan</CardTitle>
              <CardDescription className="text-sm">Current account status</CardDescription>
            </div>
          </div>
          <Badge variant="outline" className={config.badgeColor}>
            {config.label}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="relative space-y-6">
        {/* Plan Status Info */}
        <div className="space-y-3 pt-2 border-t border-muted">
          {plan === PlanType.FREE && (
            <div className="rounded-lg border bg-muted/50 p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Status</span>
                <span className="text-sm text-foreground/70">1 free message every 48 hours</span>
              </div>
            </div>
          )}

          {plan === PlanType.CREDITS && (
            <div className="rounded-lg border bg-muted/50 p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Message Credits</span>
                <span className="text-sm font-semibold text-foreground">
                  {subscription.messageCredits} remaining
                </span>
              </div>
            </div>
          )}

          {plan === PlanType.UNLIMITED && subscription.unlimitedUntil && (
            <div className="rounded-lg border bg-muted/50 p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Unlimited Until</span>
                <span className="text-sm font-semibold text-foreground">
                  {formatDate(subscription.unlimitedUntil)}
                </span>
              </div>
            </div>
          )}

          {plan === PlanType.LIFETIME && (
            <div className="flex items-center gap-3 py-4 px-3 rounded-lg bg-linear-to-r from-celestial-gold/10 to-amber-500/10 border border-celestial-gold/30">
              <Crown className="h-5 w-5 text-celestial-gold shrink-0" />
              <div>
                <p className="text-sm font-semibold text-celestial-gold">Lifetime Access</p>
                <p className="text-xs text-celestial-gold/70">Unlimited messages forever</p>
              </div>
            </div>
          )}
        </div>

        {/* Features */}
        <div className="space-y-3 pt-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Includes</p>
          <ul className="space-y-2.5">
            <li className="flex items-center gap-3 text-sm">
              <Check className={cn("h-4 w-4 shrink-0", config.color)} />
              <span className="text-foreground">AI-powered astrology readings</span>
            </li>
            <li className="flex items-center gap-3 text-sm">
              <Check className={cn("h-4 w-4 shrink-0", config.color)} />
              <span className="text-foreground">Birth chart calculations</span>
            </li>
            <li className="flex items-center gap-3 text-sm">
              <Check className={cn("h-4 w-4 shrink-0", config.color)} />
              <span className="text-foreground">Compatibility analysis</span>
            </li>
          </ul>
        </div>

        {/* Action Button */}
        {plan !== PlanType.LIFETIME && (
          <div className="pt-4 border-t border-muted">
            <Button
              className={cn(
                "w-full font-semibold transition-all duration-300",
                "hover:shadow-lg hover:-translate-y-0.5",
                "gradient-gold text-primary-foreground"
              )}
              onClick={onBuyMore}
              disabled={isLoading}
            >
              {isLoading ? "Processing..." : "Buy More Messages"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
