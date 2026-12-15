import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-16">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-4">This page may have moved or the address may be incorrect.</p>
      <Link className="mt-5 inline-block underline" href="/">Return to the homepage</Link>
    </main>
  );
}
