import { login } from "@/actions/auth";
export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <div className="mx-auto mt-24 max-w-sm rounded-2xl bg-white p-8 shadow-sm">
      <h1 className="font-heading text-2xl font-bold text-forest">Login Admin EcoSort</h1>
      {error && <p className="mt-3 rounded bg-red-50 p-2 text-sm text-red-700">Email atau password salah.</p>}
      <form action={login} className="mt-5 space-y-4">
        <label className="block text-sm">Email<input name="email" type="email" required className="mt-1 w-full rounded border p-2" /></label>
        <label className="block text-sm">Password<input name="password" type="password" required className="mt-1 w-full rounded border p-2" /></label>
        <button className="w-full rounded-full bg-forest py-2 text-white">Login</button>
      </form>
    </div>
  );
}
