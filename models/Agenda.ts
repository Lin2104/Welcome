import mongoose, { Schema, Document } from 'mongoose'

export interface IAgenda extends Document {
  title: string
  isCurrent: boolean
}

const AgendaSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    isCurrent: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export default mongoose.models.Agenda || mongoose.model<IAgenda>('Agenda', AgendaSchema)
