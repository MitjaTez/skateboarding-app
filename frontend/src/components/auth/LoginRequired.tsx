import Link from "next/link";
import { LogIn } from "lucide-react";

interface LoginRequiredProps {
  title?: string;
  description?: string;
  redirectTo?: string;
}

export default function LoginRequired({
  title = "Sign in to continue",
  description = "Log in to manage your spots, profile and account.",
  redirectTo,
}: LoginRequiredProps) {
  const loginHref = redirectTo
    ? `/login?redirect=${encodeURIComponent(redirectTo)}`
    : "/login";

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#1a1a1a] p-8 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-brand">
          <LogIn className="h-6 w-6" />
        </div>

        <h1 className="mb-2 text-xl font-semibold text-white">{title}</h1>
        <p className="mb-6 text-sm text-white/60">{description}</p>

        <Link
          href={loginHref}
          className="block w-full rounded-xl bg-brand px-5 py-2.5 font-semibold text-black transition hover:opacity-90"
        >
          Go to login
        </Link>

        <p className="mt-4 text-sm text-white/50">
          No account?{" "}
          <Link
            href="/register"
            className="text-white underline-offset-4 hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
