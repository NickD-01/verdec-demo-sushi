"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { cn } from "@/lib/utils";

export function CustomerHeader({ restaurantName }: { restaurantName: string }) {
  const pathname = usePathname();
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-verdec-yellow text-verdec-black">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <Link
          href="/"
          className="min-w-0 truncate font-display text-lg font-extrabold leading-none tracking-tight sm:text-xl"
        >
          {restaurantName}
        </Link>

        <nav className="flex items-center gap-1 sm:gap-3" aria-label="Hoofdmenu">
          <Link
            href="/menu"
            aria-current={pathname === "/menu" ? "page" : undefined}
            className={cn(
              "rounded-md px-3 py-2 text-sm font-semibold underline-offset-4 hover:underline",
              pathname === "/menu" && "underline decoration-2"
            )}
          >
            De kaart
          </Link>
          <Link
            href="/cart"
            className="relative flex h-10 items-center gap-2 rounded-md bg-verdec-black px-3.5 text-sm font-semibold text-verdec-yellow transition-colors hover:bg-verdec-black/85"
            aria-label={itemCount > 0 ? `Winkelwagen, ${itemCount} artikelen` : "Winkelwagen"}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Winkelwagen</span>
            {itemCount > 0 && (
              <span className="min-w-5 rounded bg-verdec-yellow px-1.5 text-center text-xs font-bold text-verdec-black">
                {itemCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
