"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { UsageResponse, PlanType } from "@/types";
import { MessageCircle, Clock, AlertCircle, CheckCircle, Crown } from "lucide-react";
import { cn } from "@/lib/utils";

interface UsageIndicatorProps {
  usage: UsageResponse;
  onBuyMoreClick?: () => void;
}

function getTimeUntilReset(resetAt: string | null): string | null {
  if (!resetAt) return null;
  const now = new Date();
  const diff = new Date(resetAt).getTime() - now.getTime();

  if (diff <= 0) return "Reset soon";

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

export function UsageIndicator({ usage, onBuyMoreClick }: UsageIndicatorProps) {
  const effectivePlan = usage.effective_plan;

  return (
    <Card className="relative overflow-hidden transition-all duration-300 hover:shadow-lg">
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-linear-to-br from-blue-500 to-cyan-500" />

      <CardHeader className="relative pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2.5 rounded-lg bg-blue-500/10">
              <MessageCircle className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold">Message Usage</CardTitle>
              <CardDescription>Your current message allocation</CardDescription>
            </div>
          </div>
          {(effectivePlan === PlanType.UNLIMITED || effectivePlan === PlanType.LIFETIME) && (
            <Badge className="bg-linear-to-r from-purple-500 to-pink-500 text-white">Unlimited</Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="relative space-y-6">
        {/* FREE plan */}
        {effectivePlan === PlanType.FREE && (
          <FreeUsage usage={usage} onBuyMoreClick={onBuyMoreClick} />
        )}

        {/* CREDITS plan */}
        {effectivePlan === PlanType.CREDITS && (
          <CreditsUsage usage={usage} onBuyMoreClick={onBuyMoreClick} />
        )}

        {/* UNLIMITED plan */}
        {effectivePlan === PlanType.UNLIMITED && (
          <UnlimitedUsage usage={usage} />
        )}

        {/* LIFETIME plan */}
        {effectivePlan === PlanType.LIFETIME && (
          <LifetimeUsage />
        )}
      </CardContent>
    </Card>
  );
}

function FreeUsage({ usage, onBuyMoreClick }: { usage: UsageResponse; onBuyMoreClick?: () => void }) {
  const used = usage.free_messages_used;
  const remaining = usage.free_messages_remaining ?? 0;
  const isLimitReached = remaining <= 0;
  const usagePercentage = Math.min(used * 100, 100);
  const resetTime = getTimeUntilReset(usage.window_reset_at);

  return (
    <>
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">
            {used} / 1 used
          </span>
          <Badge
            variant="outline"
            className={cn(
              "font-semibold",
              isLimitReached
                ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                : "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
            )}
          >
            {remaining} left
          </Badge>
        </div>
        <Progress
          value={usagePercentage}
          className={cn("h-2.5 rounded-full", isLimitReached && "bg-red-100 dark:bg-red-900/30")}
          indicatorClassName={cn(
            "transition-all duration-300 rounded-full",
            isLimitReached
              ? "bg-linear-to-r from-red-500 to-red-600"
              : "bg-linear-to-r from-blue-500 to-cyan-500"
          )}
        />
      </div>

      <div className="space-y-3 pt-2 border-t border-muted">
        {resetTime && !isLimitReached && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Resets in</span>
            </div>
            <span className="text-sm font-semibold text-foreground">{resetTime}</span>
          </div>
        )}

        {isLimitReached && (
          <div className="flex items-start gap-3 py-3 px-3 rounded-lg bg-red-500/10 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
            <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-red-800 dark:text-red-300">Message limit reached</p>
              <p className="text-xs text-red-700 dark:text-red-400 mt-1">
                {resetTime ? `Resets in ${resetTime}. ` : ""}Purchase a pack to continue chatting.
              </p>
            </div>
          </div>
        )}

        <div className="pt-2 border-t border-muted">
          <button
            onClick={onBuyMoreClick}
            className={cn(
              "w-full px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
              "bg-blue-500/10 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300",
              "hover:bg-blue-500/20 dark:hover:bg-blue-900/30 border border-blue-200 dark:border-blue-800",
              "hover:shadow-sm hover:-translate-y-0.5"
            )}
          >
            ✨ Get more messages
          </button>
        </div>
      </div>
    </>
  );
}

function CreditsUsage({ usage, onBuyMoreClick }: { usage: UsageResponse; onBuyMoreClick?: () => void }) {
  const credits = usage.message_credits;
  const isLow = credits > 0 && credits <= 3;

  return (
    <>
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">Credits Remaining</span>
          <Badge
            variant="outline"
            className={cn(
              "font-semibold",
              credits === 0
                ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                : isLow
                  ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                  : "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
            )}
          >
            {credits} credits
          </Badge>
        </div>
      </div>

      <div className="space-y-3 pt-2 border-t border-muted">
        {credits === 0 && (
          <div className="flex items-start gap-3 py-3 px-3 rounded-lg bg-red-500/10 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
            <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-red-800 dark:text-red-300">No credits remaining</p>
              <p className="text-xs text-red-700 dark:text-red-400 mt-1">
                Purchase more credits to continue chatting.
              </p>
            </div>
          </div>
        )}

        {isLow && (
          <div className="flex items-start gap-3 py-3 px-3 rounded-lg bg-yellow-500/10 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
            <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-yellow-800 dark:text-yellow-300">Running low on credits</p>
              <p className="text-xs text-yellow-700 dark:text-yellow-400 mt-1">
                Only {credits} credit{credits !== 1 ? "s" : ""} remaining.
              </p>
            </div>
          </div>
        )}

        <div className="pt-2 border-t border-muted">
          <button
            onClick={onBuyMoreClick}
            className={cn(
              "w-full px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
              "bg-blue-500/10 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300",
              "hover:bg-blue-500/20 dark:hover:bg-blue-900/30 border border-blue-200 dark:border-blue-800",
              "hover:shadow-sm hover:-translate-y-0.5"
            )}
          >
            ✨ Get more messages
          </button>
        </div>
      </div>
    </>
  );
}

function UnlimitedUsage({ usage }: { usage: UsageResponse }) {
  const expiryDate = usage.unlimited_until
    ? new Date(usage.unlimited_until).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  return (
    <div className="flex items-center gap-3 py-4 px-3 rounded-lg bg-linear-to-r from-purple-500/10 to-pink-500/10 border border-purple-200 dark:border-purple-800">
      <CheckCircle className="h-5 w-5 text-purple-500 shrink-0" />
      <div>
        <p className="text-sm font-semibold text-purple-600 dark:text-purple-400">Unlimited Messages</p>
        <p className="text-xs text-purple-600/70 dark:text-purple-400/70">
          {expiryDate ? `Active until ${expiryDate}` : "No limits on your account"}
        </p>
      </div>
    </div>
  );
}

function LifetimeUsage() {
  return (
    <div className="flex items-center gap-3 py-4 px-3 rounded-lg bg-linear-to-r from-celestial-gold/10 to-amber-500/10 border border-celestial-gold/30">
      <Crown className="h-5 w-5 text-celestial-gold shrink-0" />
      <div>
        <p className="text-sm font-semibold text-celestial-gold">Unlimited Forever</p>
        <p className="text-xs text-celestial-gold/70">Lifetime access — no limits, no expiry</p>
      </div>
    </div>
  );
}
