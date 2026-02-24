import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl items-center px-4">
      <div className="w-full rounded-xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold text-zinc-900">Auth Demo</h1>
        <p className="mt-3 text-zinc-600">
          Register and login pages are ready. Token is saved into localStorage after success.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
            href="/register"
          >
            Go to Register
          </Link>
          <Link
            className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-100"
            href="/login"
          >
            Go to Login
          </Link>
        </div>
      </div>
    </main>
  );
}
