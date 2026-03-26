// import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'

import { Posts } from './collections/Posts'
import { Comments } from './collections/Comments' 
import { Reactions } from './collections/Reactions'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Posts, Comments, Reactions],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
  pool: {
    connectionString: process.env.DATABASE_URI || 'postgresql://postgres:root@localhost:5432/payload_blog',
  },
}),
  // Add or update CORS configuration
  cors: [
    'http://localhost:5173',  // Your React app
    'http://127.0.0.1:5173',  // Alternative localhost
    'http://localhost:3000',
  ],
  
  // Add this if not present
  csrf: [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:3000',
  ],
  sharp,
  plugins: [],
})
