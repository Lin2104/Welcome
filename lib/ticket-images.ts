import QRCode from 'qrcode'
import sharp from 'sharp'
import path from 'path'
import fs from 'fs/promises'

export async function generateTicketImage(
  ticketId: string, 
  type: 'front' | 'back', 
  saveToFile = false
) {
  const frontPath = path.join(process.cwd(), 'assets', 'front.png')
  const backPath = path.join(process.cwd(), 'assets', 'back.png')
  
  const qrDataUrl = await QRCode.toDataURL(ticketId, { width: 300, margin: 1 })
  const qrBuffer = Buffer.from(qrDataUrl.split(',')[1], 'base64')
  
  // Resize QR code to exactly 248x216
  const resizedQrBuffer = await sharp(qrBuffer)
    .resize(223, 227, { fit: 'fill' })
    .png()
    .toBuffer()

  let imageBuffer: Buffer
  if (type === 'front') {
    // Position QR exactly at specified coordinates
    imageBuffer = await sharp(frontPath)
      .composite([
        {
          input: resizedQrBuffer,
          left: 224,
          top: 402,
        }
      ])
      .png()
      .toBuffer()
  } else {
    // For back.png, just return as is
    imageBuffer = await sharp(backPath).png().toBuffer()
  }

  // Save to file if requested (only in development)
  if (saveToFile && process.env.NODE_ENV === 'development') {
    const ticketsFolder = path.join(process.cwd(), 'tickets')
    try {
      await fs.access(ticketsFolder)
    } catch {
      await fs.mkdir(ticketsFolder, { recursive: true })
    }
    
    const fileName = `${ticketId}-${type}.png`
    const filePath = path.join(ticketsFolder, fileName)
    await fs.writeFile(filePath, imageBuffer)
    console.log(`Saved ticket image to ${filePath}`)
  }

  return imageBuffer
}
