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

// Delete existing model if it exists to avoid schema conflicts
delete mongoose.models.Agenda

export default mongoose.model<IAgenda>('Agenda', AgendaSchema)
