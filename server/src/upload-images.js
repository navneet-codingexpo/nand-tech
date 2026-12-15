import dotenv from 'dotenv'
import { readdir } from 'node:fs/promises'
import { dirname, extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { configureCloudinary } from './cloudinary.js'
import { connectDb } from './db.js'
import { Media } from './models/Media.js'

dotenv.config({ path: resolve(dirname(fileURLToPath(import.meta.url)), '../../.env') })

const imagesDir = resolve(dirname(fileURLToPath(import.meta.url)), '../../public/images')
const skip = new Set(['leadership-ref.png', 'leadership-team-ref.png'])

const files = (await readdir(imagesDir)).filter((file) => {
  if (skip.has(file)) return false
  return ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif'].includes(extname(file).toLowerCase())
})

const cloudinary = configureCloudinary()
await connectDb()
const folder = process.env.CLOUDINARY_FOLDER || 'nand-tech'

for (const file of files) {
  const localPath = `/images/${file}`
  const uploaded = await cloudinary.uploader.upload(resolve(imagesDir, file), {
    folder,
    public_id: file.replace(/\.[^.]+$/, ''),
    overwrite: true,
    resource_type: 'image',
    use_filename: true,
    unique_filename: false,
  })
  await Media.findOneAndUpdate(
    { localPath },
    {
      localPath,
      publicId: uploaded.public_id,
      url: uploaded.secure_url,
      format: uploaded.format,
      bytes: uploaded.bytes,
    },
    { upsert: true, new: true },
  )
  console.log(localPath, '->', uploaded.secure_url)
}

console.log(`Uploaded ${files.length} images to Cloudinary.`)
