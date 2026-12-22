import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-md flex-col items-start justify-center px-6 py-16">
      <h1 className="text-3xl font-extrabold tracking-tight">Deze pagina bestaat niet</h1>
      <p className="mt-3 text-muted-foreground">De link klopt niet meer of de pagina is verplaatst.</p>
      <Link href="/menu" className="mt-6 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">
        Naar de kaart
      </Link>
    </main>
  );
}
