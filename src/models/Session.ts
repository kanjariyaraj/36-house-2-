import mongoose, { Document, Schema } from 'mongoose';

export interface ISession extends Document {
  eventId: mongoose.Types.ObjectId;
  title: string;
  description: string;
  speaker: string;
  startTime: Date;
  endTime: Date;
  location: string;
  capacity: number;
  registeredAttendees: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const SessionSchema: Schema = new Schema({
  eventId: { type: Schema.Types.ObjectId, ref: 'Event', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  speaker: { type: String, required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  location: { type: String, required: true },
  capacity: { type: Number, required: true },
  registeredAttendees: [{ type: Schema.Types.ObjectId, ref: 'User' }]
}, {
  timestamps: true
});

// Prevent model recompilation
const Session = (mongoose.models && mongoose.models.Session) || mongoose.model('Session', SessionSchema);
export default Session;