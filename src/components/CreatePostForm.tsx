'use client'

import { useActionState, useEffect, useState } from 'react'
import Select from 'react-select'
import type { CreatePostState } from '@/server/actions/createPostValidated'
import { createPostValidated } from '@/server/actions/createPostValidated'

type Category = { id: number | string; title: string }

const initialState: CreatePostState = { ok: false }

export default function CreatePostForm({ categories }: { categories: Category[] }) {
  const [state, formAction, pending] = useActionState(createPostValidated, initialState)
  const [localMessage, setLocalMessage] = useState<string | null>(null)

  const [title, setTitle] = useState('')
  const [slug, setSlug] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState<{ label: string; value: string | number }[]>([])

  useEffect(() => {
    if (state?.ok) {
      setLocalMessage('✅ Post created')
      setTitle('')
      setSlug('')
      setContent('')
      setCategory([])
      const t = setTimeout(() => setLocalMessage(null), 2500)
      return () => clearTimeout(t)
    }
  }, [state])

  const options = categories.map((c) => ({ value: c.id, label: c.title }))

  return (
    <form
      action={formAction}
      className="rounded-2xl border border-gray-200/70 bg-white/80 p-5 shadow-sm backdrop-blur"
    >
      <h3 className="mb-4 text-lg font-semibold">✍️ Create a New Post</h3>

      <div className="mb-4">
        <label className="mb-1 block text-sm font-medium">Title</label>
        <input
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. “My first post”"
          className="w-full rounded-md border border-gray-300 p-2 outline-none focus:ring focus:ring-blue-200"
        />
        {state?.fieldErrors?.title && <p className="mt-1 text-xs text-red-600">{state.fieldErrors.title}</p>}
      </div>

      <div className="mb-4">
        <label className="mb-1 block text-sm font-medium">Slug</label>
        <input
          name="slug"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          placeholder="my-first-post"
          className="w-full rounded-md border border-gray-300 p-2 outline-none focus:ring focus:ring-blue-200"
        />
        {state?.fieldErrors?.slug && <p className="mt-1 text-xs text-red-600">{state.fieldErrors.slug}</p>}
      </div>

      <div className="mb-4">
        <label className="mb-1 block text-sm font-medium">Content</label>
        <textarea
          name="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write a short post..."
          rows={5}
          className="w-full rounded-md border border-gray-300 p-2 outline-none focus:ring focus:ring-blue-200"
        />
        {state?.fieldErrors?.content && <p className="mt-1 text-xs text-red-600">{state.fieldErrors.content}</p>}
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-sm font-medium">Category</label>
        <Select
          options={options}
          value={category}
          onChange={(v) => setCategory(v as { label: string; value: string | number }[])}
          placeholder="Select a category..."
          isSearchable
          isMulti={true}
          className="text-sm"
        />
        {category.map((el) => (
          <input key={el.value} type="hidden" name="categories" value={el.value} />
        ))}
        {state?.fieldErrors?.categories && <p className="mt-1 text-xs text-red-600">{state.fieldErrors.categories}</p>}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex cursor-pointer items-center rounded-md bg-black px-4 py-2 text-white shadow-sm transition-all duration-200
             hover:bg-slate-800 hover:shadow-md hover:-translate-y-[1px]
             active:translate-y-[0px] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2
             disabled:cursor-not-allowed disabled:opacity-60 disabled:translate-y-0"
        >
          {pending ? 'Creating…' : 'Create Post'}
        </button>
        {localMessage && <span className="text-sm text-gray-600">{localMessage}</span>}
      </div>
    </form>
  )
}
