import Link from "next/link";

const MARKETING_URL = "https://verdec.vercel.app";

export function DemoBanner() {
  return (
    <div className="bg-verdec-black px-4 py-1.5 text-center text-xs text-white/80">
      <span className="hidden sm:inline">Voorbeeldsite van Verdec.</span>{" "}
      <Link
        href="/admin/login"
        className="font-semibold text-verdec-yellow underline-offset-2 hover:underline"
      >
        Bekijk het eigenaarsdashboard
      </Link>
      <span className="mx-1.5 text-white/40" aria-hidden="true">
        |
      </span>
      <a href={MARKETING_URL} className="underline-offset-2 hover:text-white hover:underline">
        Naar Verdec
      </a>
    </div>
  );
}
