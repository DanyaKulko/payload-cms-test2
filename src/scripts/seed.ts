import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../payload.config'

async function run() {
  const payload = await getPayload({ config })
  const email = 'test@example.com'
  const password = 'test'
  const existing = await payload.find({
    collection: 'users',
    where: { email: { equals: email } },
    limit: 1,
  })
  if (existing.docs.length === 0) {
    await payload.create({
      collection: 'users',
      data: { email, password, name: 'test' },
    })
  }
  console.log('Users seeded')
  console.log('')
  console.log('Seeding categories...')
  const categories = ['News', 'Updates', 'Tutorials']
  for (const title of categories) {
    const existingCategory = await payload.find({
      collection: 'categories',
      where: { title: { equals: title } },
      limit: 1,
    })
    if (existingCategory.docs.length === 0) {
      await payload.create({
        collection: 'categories',
        data: {
          title,
          slug: title.toLowerCase().replace(/\s+/g, '-'),
          owner: existing.docs[0].id
        },
      })
    }
  }
  console.log('Categories seeded')
  process.exit(0)
}
run()
