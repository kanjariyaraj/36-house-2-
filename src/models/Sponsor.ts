import mongoose, { Document, Schema } from 'mongoose';

export interface ISponsor extends Document {
  userId: mongoose.Types.ObjectId;
  companyName: string;
  contactPerson: string;
  phone: string;
  address: string;
  sponsorshipTier: 'gold' | 'silver' | 'bronze';
  packageDetails: string;
  logoUrl?: string;
  brochureUrl?: string;
  videoUrl?: string;
  leadsCount: number;
  roiMetrics: {
    impressions: number;
    engagements: number;
    conversions: number;
  };
}

const SponsorSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  companyName: { type: String, required: true },
  contactPerson: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  sponsorshipTier: { 
    type: String, 
    enum: ['gold', 'silver', 'bronze'],
    required: true
  },
  packageDetails: { type: String, required: true },
  logoUrl: { type: String },
  brochureUrl: { type: String },
  videoUrl: { type: String },
  leadsCount: { type: Number, default: 0 },
  roiMetrics: {
    impressions: { type: Number, default: 0 },
    engagements: { type: Number, default: 0 },
    conversions: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

// Prevent model recompilation
const Sponsor = (mongoose.models && mongoose.models.Sponsor) || mongoose.model('Sponsor', SponsorSchema);
export default Sponsor;