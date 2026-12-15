import mongoose from 'mongoose'

const mediaSchema = new mongoose.Schema(
  {
    localPath: { type: String, required: true, unique: true, trim: true },
    publicId: { type: String, required: true },
    url: { type: String, required: true },
    format: String,
    bytes: Number,
  },
  { timestamps: true },
)

export const Media = mongoose.models.Media || mongoose.model('Media', mediaSchema)
