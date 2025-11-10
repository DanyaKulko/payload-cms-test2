'use server'

import config from '../../payload.config'
import { redirect } from 'next/navigation'
import { login } from '@payloadcms/next/auth'

export async function authorizeUser(formData: FormData) {
  const email = String(formData.get('email') ?? '')
  const password = String(formData.get('password') ?? '')

  await login({
    collection: 'users',
    email,
    password,
    config,
  })

  redirect('/')
}
