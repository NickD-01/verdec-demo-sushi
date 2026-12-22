"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { ProductImage } from "@/components/ui/product-image";
import { ExtrasPickerDialog } from "@/components/products/extras-picker-dialog";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { BRAND } from "@/lib/brand";
import { cn, formatPrice } from "@/lib/utils";
import { appendOptionsToDisplayName } from "@/lib/sauces";
import type { ProductWithCategory } from "@/types";

interface ProductCardProps {
  product: ProductWithCategory;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const [extrasOpen, setExtrasOpen] = useState(false);

  const handleAdd = () => {
    if (!product.available) return;
    if (product.allowsSauceCustomization) {
      setExtrasOpen(true);
      return;
    }
    addItem({
      productId: product.id,
      name: product.name,
      basePrice: product.price,
      price: product.price,
      imageUrl: product.imageUrl,
      sauces: [],
      seasonings: [],
    });
    toast({ title: "Toegevoegd aan winkelwagen", description: product.name });
  };

  const handleExtrasConfirm = (payload: {
    sauces: string[];
    seasonings: string[];
    unitPrice: number;
  }) => {
    const displayName = appendOptionsToDisplayName(
      product.name,
      payload.sauces,
      payload.seasonings
    );
    addItem({
      productId: product.id,
      name: displayName,
      basePrice: product.price,
      price: payload.unitPrice,
      imageUrl: product.imageUrl,
      sauces: payload.sauces,
      seasonings: payload.seasonings,
    });
    toast({ title: "Toegevoegd aan winkelwagen", description: displayName });
  };

  if (BRAND.layout === "grid") {
    return (
      <li className={cn("flex min-w-0 flex-col", !product.available && "opacity-60")}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-muted">
          <ProductImage
            src={product.imageUrl}
            alt={product.name}
            sizes="(max-width: 768px) 46vw, 260px"
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={handleAdd}
            disabled={!product.available}
            aria-label={`${product.name} toevoegen aan winkelwagen`}
            className="absolute bottom-2 right-2 flex h-10 w-10 items-center justify-center rounded-full bg-verdec-black text-verdec-yellow shadow-sm transition-transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-2.5 flex items-baseline justify-between gap-2">
          <h3 className="min-w-0 break-words text-base font-bold leading-tight">{product.name}</h3>
          <span className="shrink-0 font-display text-base font-bold tabular-nums">
            {formatPrice(product.price)}
          </span>
        </div>
        {product.popular && product.available && (
          <span className="mt-1 w-fit rounded bg-verdec-yellow px-1.5 py-0.5 text-[11px] font-bold leading-none text-verdec-black">
            Favoriet
          </span>
        )}
        {product.description && (
          <p className="mt-1 line-clamp-2 text-sm leading-snug text-muted-foreground">
            {product.description}
          </p>
        )}
        {product.allowsSauceCustomization && product.available && (
          <p className="mt-1 text-xs text-muted-foreground">{BRAND.extrasNote}</p>
        )}
        {!product.available && (
          <p className="mt-1 text-xs font-semibold text-destructive">Vandaag niet beschikbaar</p>
        )}
        <ExtrasPickerDialog
          product={product}
          open={extrasOpen}
          onOpenChange={setExtrasOpen}
          onConfirm={handleExtrasConfirm}
        />
      </li>
    );
  }

  return (
    <li className={`border-b py-4 last:border-b-0 ${product.available ? "" : "opacity-60"}`}>
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <h3 className="text-lg font-bold leading-tight">{product.name}</h3>
            {product.popular && product.available && (
              <span className="shrink-0 rounded bg-verdec-yellow px-1.5 py-0.5 text-[11px] font-bold leading-none text-verdec-black">
                Favoriet
              </span>
            )}
            <span
              className={cn("mb-1 min-w-4 flex-1", BRAND.leaders && "border-b-2 border-dotted border-foreground/25")}
              aria-hidden="true"
            />
            <span className="shrink-0 font-display text-lg font-bold tabular-nums">
              {formatPrice(product.price)}
            </span>
          </div>
          {product.description && (
            <p className="mt-1 max-w-prose text-sm leading-snug text-muted-foreground">
              {product.description}
            </p>
          )}
          {product.allowsSauceCustomization && product.available && (
            <p className="mt-1 text-xs text-muted-foreground">{BRAND.extrasNote}</p>
          )}
          {!product.available && (
            <p className="mt-1 text-xs font-semibold text-destructive">Vandaag niet beschikbaar</p>
          )}
        </div>

        <div className="relative h-24 w-24 shrink-0 sm:h-28 sm:w-28">
          <div className="relative h-full w-full overflow-hidden rounded-md bg-muted">
            <ProductImage
              src={product.imageUrl}
              alt={product.name}
              sizes="112px"
              className="h-full w-full object-cover"
            />
          </div>
          <button
            type="button"
            onClick={handleAdd}
            disabled={!product.available}
            aria-label={`${product.name} toevoegen aan winkelwagen`}
            className="absolute -bottom-2 -right-2 flex h-10 w-10 items-center justify-center rounded-full bg-verdec-black text-verdec-yellow shadow-sm ring-2 ring-background transition-transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <ExtrasPickerDialog
        product={product}
        open={extrasOpen}
        onOpenChange={setExtrasOpen}
        onConfirm={handleExtrasConfirm}
      />
    </li>
  );
}
