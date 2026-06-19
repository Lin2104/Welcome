import path from 'path'
import fs from 'fs/promises'
import { config } from 'dotenv'
import cloudinary from '../lib/cloudinary'

// Load environment variables from .env.local
config({ path: path.join(process.cwd(), '.env.local') })

async function uploadBaseImages() {
  const assetsPath = path.join(process.cwd(), 'assets')
  const files = [
    'front.png',
    'back.png',
    'Vip_front.png',
    'Vip_back.png'
  ]

  for (const file of files) {
    const filePath = path.join(assetsPath, file)
    const publicId = file.replace('.png', '')
    
    console.log(`Uploading ${file}...`)
    const result = await cloudinary.uploader.upload(filePath, {
      public_id: publicId,
      folder: 'ticket-template'
    })
    
    console.log(`Uploaded ${file}: ${result.secure_url}`)
  }
}

uploadBaseImages().then(() => {
  console.log('All base images uploaded!')
  process.exit(0)
}).catch(err => {
  console.error('Error uploading base images:', err)
  process.exit(1)
})
