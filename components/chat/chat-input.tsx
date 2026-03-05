"use client";

import { useState, KeyboardEvent, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Loader2, AlertCircle, Sparkles, Zap } from "lucide-react";
import { ChartSelector } from "./chart-selector";
import { BirthChartResponse, PlanType, ProductType } from "@/types";
import { cn } from "@/lib/utils";
import { useSubscription, useUsage } from "@/hooks";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { createCheckoutSessionAction } from "@/actions";
import { PurchaseDialog } from "@/components/subscription/purchase-dialog";

interface ChatInputProps {
  onSendMessage: (content: string) => void;
  charts: BirthChartResponse[];
  selectedChartIds: string[];
  onToggleChart: (chartId: string) => void;
  isConnected: boolean;
  isLoading?: boolean;
}

const MAX_LENGTH = 2000;

export function ChatInput({
  onSendMessage,
  charts,
  selectedChartIds,
  onToggleChart,
  isConnected,
  isLoading = false,
}: ChatInputProps) {
  const [input, setInput] = useState("");
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [showPurchaseDialog, setShowPurchaseDialog] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { isLoading: isLoadingSubscription } = useSubscription();
  const { usage, isLoading: isLoadingUsage } = useUsage();

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const effectivePlan = usage?.effective_plan ?? PlanType.FREE;

  // Calculate limits based on effective plan
  const isLimitReached = (() => {
    if (effectivePlan === PlanType.UNLIMITED || effectivePlan === PlanType.LIFETIME) return false;
    if (effectivePlan === PlanType.CREDITS) return (usage?.message_credits ?? 0) <= 0;
    // FREE
    return (usage?.free_messages_remaining ?? 0) <= 0;
  })();

  const canSendMessage = !isLimitReached;

  const remaining = (() => {
    if (effectivePlan === PlanType.CREDITS) return usage?.message_credits ?? 0;
    if (effectivePlan === PlanType.FREE) return usage?.free_messages_remaining ?? 0;
    return null; // unlimited
  })();

  const isWarning = effectivePlan === PlanType.CREDITS && remaining !== null && remaining > 0 && remaining <= 3;

  const hoursUntilReset = usage?.window_reset_at
    ? Math.ceil((new Date(usage.window_reset_at).getTime() - Date.now()) / 3600000)
    : 0;

  const handleBuyMore = () => {
    setShowPurchaseDialog(true);
  };

  const handleProductSelected = async (product: ProductType) => {
    setIsUpgrading(true);
    try {
      const result = await createCheckoutSessionAction(product);
      if (result.success && result.data) {
        window.location.href = result.data.checkoutUrl;
      }
    } catch (error) {
      console.error("Failed to create checkout session:", error);
    } finally {
      setIsUpgrading(false);
    }
  };

  const handleSend = () => {
    if (!input.trim() || !isConnected || isLoading || !canSendMessage) return;

    onSendMessage(input.trim());
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (canSendMessage) {
        handleSend();
      }
    }
  };

  const canSend = input.trim().length > 0 && isConnected && !isLoading && canSendMessage;

  if (isLoadingSubscription || isLoadingUsage) {
    return (
      <div className="space-y-3">
        <div className="h-[60px] bg-muted/50 rounded-xl animate-pulse" />
      </div>
    );
  }

  const limitReachedText = effectivePlan === PlanType.FREE
    ? `Message limit reached. Resets in ${hoursUntilReset} hour${hoursUntilReset !== 1 ? "s" : ""}.`
    : "No credits remaining.";

  return (
    <div className="space-y-3">
      {/* Chart selector */}
      {charts.length > 0 && (
        <ChartSelector charts={charts} selectedChartIds={selectedChartIds} onToggleChart={onToggleChart} />
      )}

      {/* Limit reached alert */}
      {isLimitReached && (
        <Alert className="border-destructive/30 bg-destructive/5">
          <AlertCircle className="h-4 w-4 text-destructive" />
          <AlertDescription className="flex items-center justify-between gap-4">
            <span className="text-destructive">{limitReachedText}</span>
            <Button
              size="sm"
              onClick={handleBuyMore}
              disabled={isUpgrading}
              className="shrink-0 gradient-gold text-primary-foreground"
            >
              {isUpgrading ? (
                <>
                  <Loader2 className="h-3 w-3 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Zap className="h-3 w-3 mr-2" />
                  Get more messages
                </>
              )}
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Warning alert (low credits) */}
      {isWarning && !isLimitReached && (
        <Alert className="border-celestial-gold/30 bg-celestial-gold/5">
          <Sparkles className="h-4 w-4 text-celestial-gold" />
          <AlertDescription className="flex items-center justify-between gap-4">
            <span className="text-celestial-gold">
              {remaining} credit{remaining !== 1 ? "s" : ""} remaining.
            </span>
            <Button
              size="sm"
              variant="outline"
              onClick={handleBuyMore}
              disabled={isUpgrading}
              className="shrink-0 border-celestial-gold/30 text-celestial-gold hover:bg-celestial-gold/10"
            >
              {isUpgrading ? "Processing..." : "Get more"}
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Credits indicator */}
      {effectivePlan === PlanType.CREDITS && !isLimitReached && remaining !== null && !isWarning && (
        <div className="flex items-center justify-between text-xs px-1">
          <span className="text-muted-foreground">
            {remaining} credit{remaining !== 1 ? "s" : ""} remaining
          </span>
        </div>
      )}

      {/* Free plan indicator */}
      {effectivePlan === PlanType.FREE && !isLimitReached && remaining !== null && (
        <div className="flex items-center justify-between text-xs px-1">
          <span className="text-muted-foreground">
            {remaining} of 1 message remaining
          </span>
        </div>
      )}

      {/* Input area */}
      <div className="relative">
        <Textarea
          ref={textareaRef}
          value={input}
          onChange={e => {
            if (e.target.value.length <= MAX_LENGTH) {
              setInput(e.target.value);
            }
          }}
          onKeyDown={handleKeyDown}
          placeholder={
            !isConnected
              ? "Connecting to the cosmos..."
              : isLimitReached
                ? "Get more messages to continue..."
                : "Ask the stars for guidance..."
          }
          disabled={!isConnected || isLoading || isLimitReached}
          className={cn(
            "min-h-[60px] w-full resize-none rounded-xl px-4 py-3.5 pr-14",
            "bg-card/80 backdrop-blur-soft border-2 border-border",
            "focus-visible:ring-2 focus-visible:ring-celestial-gold/30 focus-visible:ring-offset-0",
            "focus-visible:border-celestial-gold/50",
            "placeholder:text-muted-foreground/80",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            isLimitReached && "border-destructive/30",
            "transition-all duration-200"
          )}
          rows={1}
        />

        {/* Send button */}
        <Button
          onClick={handleSend}
          disabled={!canSend}
          size="icon"
          className={cn(
            "absolute bottom-2.5 right-2.5 h-9 w-9 rounded-lg",
            canSend ? "gradient-gold text-primary-foreground hover-glow" : "bg-muted text-muted-foreground",
            "transition-all duration-200",
            canSend && "hover:scale-105 active:scale-95"
          )}
          aria-label="Send message"
        >
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </Button>

        {/* Input glow effect when focused */}
        <div className="absolute inset-0 rounded-xl bg-celestial-gold/5 opacity-0 pointer-events-none peer-focus:opacity-100 transition-opacity" />
      </div>

      {/* Helper text */}
      <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
        <span className="hidden md:flex items-center gap-1.5">
          <kbd className="px-1.5 py-0.5 rounded bg-muted text-xs font-mono">Enter</kbd>
          <span>to send</span>
          <span className="text-border">|</span>
          <kbd className="px-1.5 py-0.5 rounded bg-muted text-xs font-mono">Shift+Enter</kbd>
          <span>for new line</span>
        </span>
        <span className={cn("ml-auto", input.length > MAX_LENGTH * 0.9 && "text-celestial-gold")}>
          {input.length} / {MAX_LENGTH}
        </span>
      </div>

      {/* Purchase Dialog */}
      <PurchaseDialog
        open={showPurchaseDialog}
        onOpenChange={setShowPurchaseDialog}
        onSelectProduct={handleProductSelected}
        isLoading={isUpgrading}
      />
    </div>
  );
}
