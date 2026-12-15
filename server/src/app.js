import express from 'express'
import cors from 'cors'
import { connectDb } from './db.js'
import { Enquiry } from './models/Enquiry.js'
import { Media } from './models/Media.js'

const app = express()

app.use(
  cors({
    origin: [/^http:\/\/127\.0\.0\.1:\d+$/, /^http:\/\/localhost:\d+$/],
  }),
)
app.use(express.json({ limit: '1mb' }))

function cleanFields(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null
  const fields = {}
  const keys = Object.keys(input).slice(0, 80)
  for (const key of keys) {
    if (!/^[a-zA-Z0-9_-]{1,60}$/.test(key)) continue
    const value = input[key]
    if (typeof value === 'string') fields[key] = value.slice(0, 5000)
    else if (Array.isArray(value)) {
      fields[key] = value
        .filter((item) => typeof item === 'string')
        .slice(0, 40)
        .map((item) => item.slice(0, 500))
    }
  }
  return fields
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    database: Boolean(process.env.MONGODB_URI),
    cloudinary: Boolean(process.env.CLOUDINARY_CLOUD_NAME),
  })
})

app.get('/api/media', async (_req, res) => {
  try {
    await connectDb()
    const items = await Media.find().select('localPath url').lean()
    const images = Object.fromEntries(items.map((item) => [item.localPath, item.url]))
    res.json({ images })
  } catch (error) {
    res.json({ images: {}, message: error.message })
  }
})

app.post('/api/enquiries', async (req, res) => {
  try {
    const type = String(req.body?.type || '').trim().slice(0, 80)
    const page = String(req.body?.page || '').trim().slice(0, 200)
    const fields = cleanFields(req.body?.fields)
    if (!type || !fields) {
      res.status(400).json({ message: 'A valid enquiry is required.' })
      return
    }
    if (fields.website || fields.company_website) {
      res.json({ ok: true, ignored: true })
      return
    }
    await connectDb()
    const enquiry = await Enquiry.create({ type, page, fields })
    res.status(201).json({ ok: true, id: enquiry.id })
  } catch (error) {
    const status = error.status || 500
    const message =
      status === 503
        ? 'The enquiry database is not configured yet. Add MONGODB_URI and try again.'
        : 'The enquiry could not be saved.'
    res.status(status).json({ message })
  }
})

export default app
