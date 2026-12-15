import mongoose from 'mongoose'

const enquirySchema = new mongoose.Schema(
  {
    type: { type: String, required: true, trim: true, maxlength: 80, index: true },
    page: { type: String, trim: true, maxlength: 200 },
    fields: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
)

export const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema)
