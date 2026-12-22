export const dynamic = 'force-dynamic'

import { MenuView } from "@/components/menu/menu-view";
import { BRAND, categoryFilter } from "@/lib/brand";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "De kaart" };


export default async function MenuPage() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where: categoryFilter ? { category: categoryFilter } : undefined,
      include: { category: true },
      orderBy: [{ category: { sortOrder: "asc" } }, { sortOrder: "asc" }, { name: "asc" }],
    }),
    prisma.category.findMany({
      where: categoryFilter,
      orderBy: { sortOrder: "asc" },
      select: { id: true, name: true, slug: true },
    }),
  ]);

  return (
    <div className="container mx-auto max-w-3xl px-4 pb-16 pt-8">
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">De kaart</h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        {BRAND.menuIntro}
      </p>
      <MenuView products={products} categories={categories} />
    </div>
  );
}
