import { authorizeUser } from '@/server/actions/authorizeUser'
import Link from 'next/link'

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur-sm">
        <h1 className="mb-6 text-center text-2xl font-semibold text-slate-800">
          Sign in to your account
        </h1>

        <form action={authorizeUser} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              defaultValue="test@example.com"
              placeholder="you@example.com"
              className="w-full rounded-md border border-slate-300 p-2 outline-none focus:border-slate-400 focus:ring focus:ring-blue-200"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              defaultValue="test"
              placeholder="••••••••"
              className="w-full rounded-md border border-slate-300 p-2 outline-none focus:border-slate-400 focus:ring focus:ring-blue-200"
            />
          </div>

          <button
            type="submit"
            className="mt-2 w-full cursor-pointer rounded-md bg-black px-4 py-2 text-white shadow-sm transition duration-200 hover:bg-slate-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
          >
            Sign In
          </button>

          <p className="text-center text-sm text-slate-500">
            Demo credentials: <br />
            <span className="font-medium text-slate-700">test@example.com / test</span>
          </p>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-sm text-blue-600 underline hover:text-blue-700"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
