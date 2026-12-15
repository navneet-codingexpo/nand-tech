import mongoose from 'mongoose'

let connecting

export function connectDb() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    const error = new Error('MONGODB_URI is not set')
    error.status = 503
    throw error
  }
  if (mongoose.connection.readyState === 1) return Promise.resolve(mongoose.connection)
  if (!connecting) {
    connecting = mongoose.connect(uri).catch((error) => {
      connecting = null
      throw error
    })
  }
  return connecting
}
