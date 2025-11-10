import { getPayload } from 'payload'
import config from '../../payload.config'
import Link from 'next/link'
import { headers as getHeaders } from 'next/headers'
import { User } from '@/payload-types'
import CreatePostForm from '@/components/CreatePostForm'
import { logoutUser } from '@/server/actions/logoutUser'

export default async function Home() {
  const payload = await getPayload({ config })
  const headers = await getHeaders()
  const { user } = await payload.auth({ headers })

  const categories = await payload.find({ collection: 'categories', limit: 100 })
  const posts = await payload.find({
    collection: 'posts',
    sort: '-createdAt',
    limit: 20,
    depth: 1,
  })

  return (
    <div className="mx-auto max-w-3xl space-y-10 py-10">
      {!user ? (
        <div className="rounded-xl border border-slate-200 bg-white/70 p-6 text-center shadow-sm backdrop-blur">
          <p className="text-slate-700">Please sign in to create posts.</p>
          <Link
            href="/login"
            className="mt-3 inline-block rounded-md bg-black px-4 py-2 text-white shadow-sm transition hover:opacity-90"
          >
            Go to Login Page
          </Link>
        </div>
      ) : (
        <div className="text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-800">
            Welcome back, {user.name} 👋
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            You can create new posts and manage your content below.
          </p>
          <form action={logoutUser}>
            <button
              type="submit"
              className="mt-3 inline-flex cursor-pointer items-center rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 shadow-sm transition duration-200
               hover:bg-slate-100 hover:text-slate-900 hover:shadow-md
               active:scale-[0.97] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
            >
              Log out
            </button>
          </form>
        </div>
      )}

      {user && (
          <CreatePostForm categories={categories.docs} />
      )}

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-800">📰 Latest Posts</h2>

        {posts.docs.length === 0 ? (
          <p className="text-sm text-slate-500">No posts yet.</p>
        ) : (
          <ul className="grid gap-4">
            {posts.docs.map((p: any) => (
              <li
                key={p.id}
                className="rounded-xl border border-slate-200 bg-white/80 p-4 shadow-sm transition hover:shadow-md"
              >
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-slate-800">
                      {p.title}
                    </h3>
                    <span className="text-xs text-slate-400">
                      {new Date(p.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>

                  <p className="text-sm text-slate-500 line-clamp-3">
                    {p.content || 'No content.'}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-2 text-sm text-slate-600">
                    {Array.isArray(p.categories) && p.categories.length > 0 ? (
                      p.categories.map((c: any) => (
                        <span
                          key={c.id || c}
                          className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600"
                        >
                          {typeof c === 'object' ? c.title : c}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400">
                        No categories
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-xs text-slate-400">
                    by {(p.owner as User)?.name || 'Unknown'}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
