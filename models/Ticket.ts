import mongoose, { Schema, Document } from 'mongoose'

export interface ITicket extends Document {
  food_credit: number
  voted_king: boolean
  voted_queen: boolean
  is_scanned: boolean
  disabled: boolean
  isVIP: boolean
  createdAt: Date
  updatedAt: Date
}

const TicketSchema: Schema = new Schema(
  {
    food_credit: { type: Number, default: 5000 },
    voted_king: { type: Boolean, default: false },
    voted_queen: { type: Boolean, default: false },
    is_scanned: { type: Boolean, default: false },
    disabled: { type: Boolean, default: true }, // New tickets are inactive by default
    isVIP: { type: Boolean, default: false }, // VIP ticket for teachers
  },
  { timestamps: true }
)

export default mongoose.models.Ticket || mongoose.model<ITicket>('Ticket', TicketSchema)
