'use server'

import { getPayload } from 'payload'
import config from '../../payload.config'
import { headers as getHeaders } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

export type CreatePostState = {
  ok: boolean
  message?: string
  fieldErrors?: Partial<Record<'title' | 'slug' | 'content' | 'categories', string>>
}

const schema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Minimum 3 characters')
    .max(120, 'Maximum 120 characters'),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/i, 'Only Latin letters, numbers, and hyphens'),
  content: z
    .string()
    .trim()
    .min(10, 'Minimum 10 characters'),
  categories: z
    .array(z.number().int().positive())
    .min(1, 'Select at least one category'),
})

export async function createPostValidated(
  _prev: CreatePostState,
  formData: FormData
): Promise<CreatePostState> {
  const payload = await getPayload({ config })
  const headers = await getHeaders()
  const { user } = await payload.auth({ headers })
  if (!user) return { ok: false, message: 'Not authorized' }

  const rawCategories = formData.getAll('categories') as string[]
  const parsed = schema.safeParse({
    title: String(formData.get('title') ?? ''),
    slug: String(formData.get('slug') ?? ''),
    content: String(formData.get('content') ?? ''),
    categories: rawCategories.map((v) => Number(v)).filter(Number.isFinite),
  })

  if (!parsed.success) {
    const fieldErrors: CreatePostState['fieldErrors'] = {}

    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if (
        key === 'title' ||
        key === 'slug' ||
        key === 'content' ||
        key === 'categories'
      ) {
        fieldErrors[key] = issue.message
      }
    }

    return { ok: false, fieldErrors, message: 'Please check form fields' }
  }

  try {
    await payload.create({
      collection: 'posts',
      data: {
        title: parsed.data.title,
        slug: parsed.data.slug,
        content: parsed.data.content,
        categories: parsed.data.categories,
        owner: Number(user.id),
      },
    })
  } catch (e: any) {
    const msg =
      e?.code === '23505' || /duplicate key/i.test(String(e?.message))
        ? 'This slug already exists'
        : 'Failed to create post'
    return {
      ok: false,
      fieldErrors: { slug: msg },
      message: 'Fix errors and try again',
    }
  }

  revalidatePath('/')
  return { ok: true, message: 'Post created' }
}
