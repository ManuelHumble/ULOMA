export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-linen px-6 py-24 text-center">
      <section aria-labelledby="brand-name" className="max-w-2xl">
        <p className="mb-6 text-sm font-semibold uppercase tracking-[0.35em] text-amber">
          ULOMA
        </p>
        <h1
          id="brand-name"
          className="text-5xl font-semibold tracking-tight text-navy sm:text-7xl"
        >
          Find your place.
        </h1>
        <p className="mt-5 text-lg text-navy/75 sm:text-xl">
          Rent with confidence.
        </p>
        <div aria-hidden="true" className="mx-auto mt-10 h-1 w-16 rounded-full bg-amber" />
      </section>
    </main>
  );
}
