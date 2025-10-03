import mongoose, { Document, Schema } from 'mongoose';

export interface IEvent extends Document {
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  venue: string;
  capacity: number;
  organizerId: mongoose.Types.ObjectId;
  budget: number;
  status: 'draft' | 'published' | 'cancelled' | 'completed';
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  venue: { type: String, required: true },
  capacity: { type: Number, required: true },
  organizerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  budget: { type: Number, default: 0 },
  status: { 
    type: String, 
    enum: ['draft', 'published', 'cancelled', 'completed'],
    default: 'draft'
  },
  imageUrl: { type: String }
}, {
  timestamps: true
});

// Prevent model recompilation
const Event = (mongoose.models && mongoose.models.Event) || mongoose.model('Event', EventSchema);
export default Event;