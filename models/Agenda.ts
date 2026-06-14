import mongoose, { Schema, Document } from 'mongoose'

export interface IAgenda extends Document {
  title: string
  description: string
  startTime: Date
  endTime: Date
  category?: string
  location?: string
}

const AgendaSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    category: { type: String, default: '' },
    location: { type: String, default: '' },
  },
  { timestamps: true }
)

export default mongoose.models.Agenda || mongoose.model<IAgenda>('Agenda', AgendaSchema)
