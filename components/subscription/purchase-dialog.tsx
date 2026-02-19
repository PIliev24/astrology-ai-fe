"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductType } from "@/types";
import { usePlans } from "@/hooks";
import { Check, Sparkles, CreditCard, Clock, Crown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface PurchaseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectProduct: (product: ProductType) => void;
  isLoading?: boolean;
}

const productIcons = {
  [ProductType.PACK_10]: <CreditCard className="h-5 w-5" />,
  [ProductType.DAY_1]: <Clock className="h-5 w-5" />,
  [ProductType.WEEK_1]: <Clock className="h-5 w-5" />,
  [ProductType.LIFETIME]: <Crown className="h-5 w-5" />,
};

const productColors = {
  [ProductType.PACK_10]: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    text: "text-blue-500",
    hover: "hover:border-blue-500/50 hover:bg-blue-500/5",
  },
  [ProductType.DAY_1]: {
    bg: "bg-celestial-gold/10",
    border: "border-celestial-gold/30",
    text: "text-celestial-gold",
    hover: "hover:border-celestial-gold/50 hover:bg-celestial-gold/5",
  },
  [ProductType.WEEK_1]: {
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
    text: "text-purple-500",
    hover: "hover:border-purple-500/50 hover:bg-purple-500/5",
  },
  [ProductType.LIFETIME]: {
    bg: "bg-celestial-gold/10",
    border: "border-celestial-gold/30",
    text: "text-celestial-gold",
    hover: "hover:border-celestial-gold/50 hover:bg-celestial-gold/5",
  },
};

function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
  }).format(price / 100);
}

export function PurchaseDialog({
  open,
  onOpenChange,
  onSelectProduct,
  isLoading = false,
}: PurchaseDialogProps) {
  const { products, isLoading: isLoadingProducts } = usePlans();
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null);

  const handleSelectProduct = (productType: ProductType) => {
    setSelectedProduct(productType);
    onSelectProduct(productType);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="oracle-glass sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-celestial-gold" />
            <DialogTitle className="font-display text-gradient-gold">Get More Messages</DialogTitle>
          </div>
          <DialogDescription>Choose a package to continue your cosmic journey</DialogDescription>
        </DialogHeader>

        {isLoadingProducts ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-celestial-gold" />
          </div>
        ) : (
          <div className="grid gap-4 py-4">
            {products.map(product => {
              const colors = productColors[product.type];
              const isSelected = selectedProduct === product.type;
              const isLifetime = product.type === ProductType.LIFETIME;

              return (
                <div
                  key={product.type}
                  className={cn(
                    "relative rounded-xl border-2 p-4 transition-all cursor-pointer",
                    colors.border,
                    colors.hover,
                    isSelected && "ring-2 ring-celestial-gold/50"
                  )}
                  onClick={() => !isLoading && handleSelectProduct(product.type)}
                >
                  {isLifetime && (
                    <Badge className="absolute -top-2 right-4 bg-celestial-gold text-primary-foreground border-0">
                      Best Value
                    </Badge>
                  )}

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className={cn("p-2 rounded-lg", colors.bg)}>
                        <div className={colors.text}>{productIcons[product.type]}</div>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{product.name}</h3>
                        <p className="text-sm text-muted-foreground">{product.description}</p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xl font-bold text-foreground">
                        {formatPrice(product.price, product.currency)}
                      </p>
                      <p className="text-xs text-muted-foreground">one-time</p>
                    </div>
                  </div>

                  {product.features.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {product.features.slice(0, 4).map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <Check className={cn("h-4 w-4 shrink-0", colors.text)} />
                          <span className="text-foreground/80">{feature.name}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <Button
                    className={cn(
                      "w-full mt-4 transition-all",
                      isLifetime
                        ? "gradient-gold text-primary-foreground hover-glow"
                        : "bg-foreground text-background hover:bg-foreground/90"
                    )}
                    disabled={isLoading && selectedProduct === product.type}
                    onClick={e => {
                      e.stopPropagation();
                      handleSelectProduct(product.type);
                    }}
                  >
                    {isLoading && selectedProduct === product.type ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      `Buy ${product.name}`
                    )}
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
