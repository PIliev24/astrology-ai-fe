"use client";

import { useState, useEffect } from "react";
import { useSubscription, useUsage, usePlans, useAuth } from "@/hooks";
import { api } from "@/services/api-client";
import { ENDPOINTS } from "@/constants";
import { SubscriptionCard } from "@/components/subscription/subscription-card";
import { UsageIndicator } from "@/components/subscription/usage-indicator";
import { PurchaseDialog } from "@/components/subscription/purchase-dialog";
import { createCheckoutSessionAction } from "@/actions";
import { ProductType } from "@/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Loader2, Settings, AlertCircle, Sparkles, Crown, CreditCard, Star, User, Shield, Check, Gift, Copy } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { subscription, isLoading: isLoadingSubscription } = useSubscription();
  const { usage, isLoading: isLoadingUsage } = useUsage();
  const { products, isLoading: isLoadingPlans } = usePlans();
  const { user } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPurchaseDialog, setShowPurchaseDialog] = useState(false);
  const [referralUrl, setReferralUrl] = useState<string | null>(null);
  const [referralStats, setReferralStats] = useState({ total: 0, successful: 0 });
  const [referralCopied, setReferralCopied] = useState(false);
  const [loadingReferral, setLoadingReferral] = useState(false);

  const loadReferralLink = async () => {
    setLoadingReferral(true);
    try {
      const data = (await api.get(ENDPOINTS.REFERRALS.MY_LINK)) as {
        referral_url: string;
        total_referrals: number;
        successful_referrals: number;
      };
      setReferralUrl(data.referral_url);
      setReferralStats({ total: data.total_referrals, successful: data.successful_referrals });
    } catch {
      // Silently fail - referral is optional
    } finally {
      setLoadingReferral(false);
    }
  };

  const copyReferralLink = async () => {
    if (!referralUrl) return;
    await navigator.clipboard.writeText(referralUrl);
    setReferralCopied(true);
    setTimeout(() => setReferralCopied(false), 2000);
  };

  const handlePurchase = async (product: ProductType) => {
    setIsProcessing(true);
    setError(null);

    try {
      const result = await createCheckoutSessionAction(product);

      if (result.success && result.data) {
        window.location.href = result.data.checkoutUrl;
      } else {
        setError(result.error || "Failed to create checkout session");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    } finally {
      setIsProcessing(false);
    }
  };

  const getProductIcon = (productType: ProductType) => {
    switch (productType) {
      case ProductType.LIFETIME:
        return Crown;
      case ProductType.PACK_10:
        return CreditCard;
      default:
        return Sparkles;
    }
  };

  const getProductGradient = (productType: ProductType) => {
    switch (productType) {
      case ProductType.LIFETIME:
        return "from-celestial-gold to-celestial-copper";
      case ProductType.WEEK_1:
        return "from-celestial-violet to-celestial-teal";
      case ProductType.DAY_1:
        return "from-celestial-indigo to-celestial-violet";
      default:
        return "from-blue-500 to-cyan-500";
    }
  };

  if (isLoadingSubscription || isLoadingUsage || isLoadingPlans) {
    return (
      <div className="min-h-full bg-background relative">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full gradient-gold flex items-center justify-center zodiac-glow animate-pulse">
              <Loader2 className="h-8 w-8 animate-spin text-primary-foreground" />
            </div>
            <p className="text-sm text-foreground/70">Loading your celestial settings...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!subscription || !usage) {
    return (
      <div className="min-h-full bg-background relative">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <Alert variant="destructive" className="celestial-card border-destructive/30">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle className="font-display">Connection Lost</AlertTitle>
            <AlertDescription>
              Failed to load subscription information. The stars are momentarily obscured. Please try refreshing the
              page.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-background relative">
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-celestial-violet/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 py-8 max-w-6xl space-y-8 relative z-10">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center zodiac-glow">
              <Settings className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-gradient-gold">Settings</h1>
              <p className="text-foreground/70">Manage your account and purchases</p>
            </div>
          </div>
        </div>

        {error && (
          <Alert variant="destructive" className="celestial-card border-destructive/30 ">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle className="font-display">Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-celestial-gold" />
                <h2 className="font-display text-xl font-semibold text-gradient-gold">Current Status</h2>
              </div>
              <SubscriptionCard
                subscription={subscription}
                onBuyMore={() => setShowPurchaseDialog(true)}
                isLoading={isProcessing}
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-celestial-gold" />
                <h2 className="font-display text-xl font-semibold text-gradient-gold">Usage Statistics</h2>
              </div>
              <UsageIndicator
                usage={usage}
                onBuyMoreClick={() => setShowPurchaseDialog(true)}
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-celestial-gold" />
                <h2 className="font-display text-xl font-semibold text-gradient-gold">Account</h2>
              </div>
              <Card className="celestial-card">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg gradient-gold flex items-center justify-center">
                      <User className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <CardTitle className="font-display text-lg">Profile Information</CardTitle>
                      <CardDescription>Your account details</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-foreground/60 uppercase tracking-wider">Name</label>
                      <p className="text-foreground font-medium">{user?.name || "Not set"}</p>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-foreground/60 uppercase tracking-wider">Email</label>
                      <p className="text-foreground font-medium">{user?.email}</p>
                    </div>
                  </div>
                  <Separator className="bg-border/50" />
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Shield className="h-5 w-5 text-celestial-violet" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Security</p>
                      <p className="text-xs text-foreground/60">Password managed via authentication provider</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Referral Program */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Gift className="h-4 w-4 text-celestial-gold" />
                <h2 className="font-display text-xl font-semibold text-gradient-gold">Share & Get Free Messages</h2>
              </div>
              <Card className="celestial-card">
                <CardHeader>
                  <CardTitle className="font-display text-lg">Invite Friends</CardTitle>
                  <CardDescription>
                    Share your referral link and both you and your friend get 3 free messages when they sign up.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {referralUrl ? (
                    <>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 rounded-lg bg-muted/50 px-3 py-2 text-sm font-mono truncate">
                          {referralUrl}
                        </div>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={copyReferralLink}
                          className="shrink-0"
                        >
                          {referralCopied ? (
                            <Check className="h-4 w-4 text-green-500" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <span>Total invites: {referralStats.total}</span>
                        <span>Successful: {referralStats.successful}</span>
                      </div>
                    </>
                  ) : (
                    <Button
                      onClick={loadReferralLink}
                      disabled={loadingReferral}
                      className="gradient-gold text-primary-foreground"
                    >
                      {loadingReferral ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Gift className="mr-2 h-4 w-4" />
                          Get My Referral Link
                        </>
                      )}
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Crown className="h-4 w-4 text-celestial-gold" />
              <h2 className="font-display text-xl font-semibold text-gradient-gold">Available Packages</h2>
            </div>
            <div className="space-y-4">
              {products.map(product => {
                const Icon = getProductIcon(product.type);
                const isLifetime = product.type === ProductType.LIFETIME;

                return (
                  <Card
                    key={product.type}
                    className={cn(
                      "celestial-card transition-all duration-300 hover-lift overflow-hidden",
                      isLifetime && "zodiac-border-glow"
                    )}
                  >
                    {isLifetime && (
                      <div className="absolute top-3 right-3">
                        <Badge className="gradient-gold text-primary-foreground text-xs border-0">Best Value</Badge>
                      </div>
                    )}
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "w-10 h-10 rounded-lg bg-gradient-to-br flex items-center justify-center",
                            getProductGradient(product.type)
                          )}
                        >
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="font-display text-lg">{product.name}</CardTitle>
                          <CardDescription className="text-xs">{product.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-bold text-gradient-gold">
                          {`€${(product.price / 100).toFixed(2)}`}
                        </span>
                        <span className="text-sm text-muted-foreground">one-time</span>
                      </div>

                      {product.features.length > 0 && (
                        <ul className="space-y-2">
                          {product.features.slice(0, 3).map((feature, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm">
                              <Check className="h-4 w-4 text-celestial-gold shrink-0 mt-0.5" />
                              <span className="text-muted-foreground">{feature.name}</span>
                            </li>
                          ))}
                          {product.features.length > 3 && (
                            <li className="text-xs text-muted-foreground/70 pl-6">
                              +{product.features.length - 3} more
                            </li>
                          )}
                        </ul>
                      )}

                      <Button
                        className={cn(
                          "w-full",
                          isLifetime
                            ? "gradient-gold text-primary-foreground hover-glow"
                            : ""
                        )}
                        variant={isLifetime ? "default" : "outline"}
                        onClick={() => handlePurchase(product.type)}
                        disabled={isProcessing}
                      >
                        {isProcessing ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          `Buy ${product.name}`
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>

        <PurchaseDialog
          open={showPurchaseDialog}
          onOpenChange={setShowPurchaseDialog}
          onSelectProduct={handlePurchase}
          isLoading={isProcessing}
        />
      </div>
    </div>
  );
}
