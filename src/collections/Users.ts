import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    useAPIKey: false,
    cookies: {
      secure: process.env.NODE_ENV === 'production',
    },
    tokenExpiration: 7 * 24 * 60 * 60, // 7 days
  },
  fields: [
    { name: 'name', type: 'text', required: true },
  ],
}
