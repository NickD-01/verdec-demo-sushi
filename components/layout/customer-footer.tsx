import Link from "next/link";
import { BRAND } from "@/lib/brand";

interface CustomerFooterProps {
  restaurantName: string;
  address: string;
  phone: string;
  openingHours: string;
}

export function CustomerFooter({
  restaurantName,
  address,
  phone,
  openingHours,
}: CustomerFooterProps) {
  const telHref = `tel:${phone.replace(/[^+\d]/g, "")}`;

  return (
    <footer className="bg-verdec-black text-white">
      <div className="container mx-auto grid gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-extrabold tracking-tight text-verdec-yellow">
            {restaurantName}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
            {BRAND.footerBlurb}
          </p>
        </div>

        <div>
          <h2 className="font-display text-base font-bold">Openingsuren</h2>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-white/70">
            {openingHours}
          </p>
        </div>

        <div>
          <h2 className="font-display text-base font-bold">Adres en contact</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/70">{address}</p>
          <a href={telHref} className="mt-1 inline-block text-sm text-white/70 underline-offset-2 hover:text-white hover:underline">
            {phone}
          </a>
          <nav className="mt-4 flex flex-col gap-1.5 text-sm text-white/70" aria-label="Snelle links">
            <Link href="/menu" className="hover:text-white">
              De kaart
            </Link>
            <Link href="/cart" className="hover:text-white">
              Winkelwagen
            </Link>
          </nav>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {restaurantName}. Website door Verdec.
      </div>
    </footer>
  );
}
