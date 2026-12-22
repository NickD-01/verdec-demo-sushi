export const dynamic = 'force-dynamic'

import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";
import { BRAND, LIST_CLASS, categoryFilter } from "@/lib/brand";
import { HERO_IMAGE } from "@/lib/images";
import { getOpenStatus } from "@/lib/open-status";
import { prisma } from "@/lib/prisma";
import { getSettings } from "@/lib/settings";

export default async function HomePage() {
  const [settings, popularProducts] = await Promise.all([
    getSettings(),
    prisma.product.findMany({
      where: {
        popular: true,
        available: true,
        ...(categoryFilter ? { category: categoryFilter } : {}),
      },
      include: { category: true },
      take: 4,
    }),
  ]);
  const status = getOpenStatus(settings.openTime, settings.closeTime);

  return (
    <>
      <section className="bg-verdec-yellow text-verdec-black">
        <div className="container mx-auto grid items-center gap-6 px-4 py-8 md:grid-cols-[1.3fr_1fr] md:gap-10 md:py-10">
          <div>
            <p className="text-sm font-bold">{status.label}</p>
            <h1 className="mt-2 text-4xl font-extrabold leading-[0.98] tracking-tight sm:text-5xl lg:text-6xl">
              {BRAND.heroTitle}
            </h1>
            <p className="mt-3 max-w-md text-base leading-snug sm:text-lg">{BRAND.heroText}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                href="/menu"
                className="inline-flex h-12 items-center rounded-md bg-verdec-black px-8 text-base font-bold text-verdec-yellow transition-colors hover:bg-verdec-black/85"
              >
                Bestel nu
              </Link>
              <a
                href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`}
                className="text-sm font-semibold underline decoration-2 underline-offset-4"
              >
                of bel {settings.phone}
              </a>
            </div>
          </div>

          <div className="relative hidden aspect-[4/3] w-full overflow-hidden rounded-md bg-verdec-black/10 md:block">
            <Image
              src={HERO_IMAGE}
              alt={BRAND.heroAlt}
              fill
              priority
              quality={90}
              sizes="(max-width: 1024px) 45vw, 480px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {popularProducts.length > 0 && (
        <section className="container mx-auto max-w-3xl px-4 py-14">
          <h2 className="border-b-4 border-verdec-rule pb-1 text-3xl font-extrabold tracking-tight">
            {BRAND.popularLabel}
          </h2>
          <ul className={LIST_CLASS}>
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ul>
          <Link
            href="/menu"
            className="mt-6 inline-block font-semibold underline decoration-2 underline-offset-4 hover:decoration-verdec-rule"
          >
            Bekijk de hele kaart
          </Link>
        </section>
      )}

      <section className="border-t bg-muted/60">
        <div className="container mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-extrabold tracking-tight">Zo werkt afhalen</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {BRAND.steps.map((step) => (
              <li key={step.title} className="border-t-2 border-verdec-black pt-3">
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
