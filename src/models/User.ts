import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: 'organizer' | 'attendee' | 'vendor' | 'sponsor' | 'admin';
  isVerified: boolean;
  mfaEnabled: boolean;
  mfaSecret?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['organizer', 'attendee', 'vendor', 'sponsor', 'admin'],
    required: true 
  },
  isVerified: { type: Boolean, default: false },
  mfaEnabled: { type: Boolean, default: false },
  mfaSecret: { type: String },
}, {
  timestamps: true
});

// Prevent model recompilation
const User = (mongoose.models && mongoose.models.User) || mongoose.model('User', UserSchema);
export default User;