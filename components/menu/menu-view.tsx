"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import { Input } from "@/components/ui/input";
import { LIST_CLASS } from "@/lib/brand";
import { cn } from "@/lib/utils";
import type { ProductWithCategory } from "@/types";

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface MenuViewProps {
  products: ProductWithCategory[];
  categories: Category[];
}

function matchesSearch(product: ProductWithCategory, query: string) {
  const q = query.toLowerCase();
  return (
    product.name.toLowerCase().includes(q) ||
    product.description.toLowerCase().includes(q) ||
    product.category.name.toLowerCase().includes(q)
  );
}

export function MenuView({ products, categories }: MenuViewProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const query = searchQuery.trim();
  const isSearching = query.length > 0;

  const searchResults = useMemo(
    () => (isSearching ? products.filter((p) => matchesSearch(p, query)) : []),
    [products, query, isSearching]
  );

  const sections = categories
    .filter((cat) => activeCategory === "all" || cat.slug === activeCategory)
    .map((cat) => ({
      category: cat,
      products: products.filter((p) => p.category.slug === cat.slug),
    }))
    .filter((s) => s.products.length > 0);

  return (
    <>
      <div className="sticky top-16 z-30 -mx-4 border-b bg-background px-4 pb-3 pt-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Zoek op naam, bv. maki"
            className="h-11 bg-muted/60 pl-9 pr-10 text-base"
            aria-label="Zoek in de kaart"
            autoComplete="off"
          />
          {isSearching && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded text-muted-foreground hover:text-foreground"
              aria-label="Zoekopdracht wissen"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {!isSearching && (
          <div className="-mb-1 mt-3 flex gap-1 overflow-x-auto pb-1" role="tablist" aria-label="Categorieën">
            <CategoryTab active={activeCategory === "all"} onClick={() => setActiveCategory("all")}>
              Alles
            </CategoryTab>
            {categories.map((cat) => (
              <CategoryTab
                key={cat.id}
                active={activeCategory === cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
              >
                {cat.name}
              </CategoryTab>
            ))}
          </div>
        )}
      </div>

      {isSearching ? (
        <div className="mt-4">
          <p className="text-sm text-muted-foreground" role="status">
            {searchResults.length === 0
              ? `Niets gevonden voor “${query}”. Probeer een kortere zoekterm.`
              : `${searchResults.length} resultaat${searchResults.length === 1 ? "" : "en"}`}
          </p>
          <ul className={LIST_CLASS || "mt-2"}>
            {searchResults.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ul>
        </div>
      ) : (
        <div className="space-y-10 pt-6">
          {sections.map(({ category, products: items }) => (
            <section key={category.id} aria-labelledby={`cat-${category.slug}`}>
              <h2
                id={`cat-${category.slug}`}
                className="border-b-4 border-verdec-rule pb-1 text-2xl font-extrabold tracking-tight"
              >
                {category.name}
              </h2>
              <ul className={LIST_CLASS}>
                {items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </>
  );
}

function CategoryTab({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "shrink-0 rounded-md px-3.5 py-2 text-sm font-semibold transition-colors",
        active ? "bg-verdec-black text-verdec-yellow" : "text-muted-foreground hover:bg-muted hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}
