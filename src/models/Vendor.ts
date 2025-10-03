import mongoose, { Document, Schema } from 'mongoose';

export interface IVendor extends Document {
  userId: mongoose.Types.ObjectId;
  companyName: string;
  contactPerson: string;
  phone: string;
  address: string;
  services: string[];
  complianceScore: number;
  vettingStatus: 'pending' | 'approved' | 'rejected';
  performanceRating: number;
  onTimePercentage: number;
}

const VendorSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  companyName: { type: String, required: true },
  contactPerson: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  services: [{ type: String }],
  complianceScore: { type: Number, default: 0 },
  vettingStatus: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  performanceRating: { type: Number, default: 0 },
  onTimePercentage: { type: Number, default: 0 }
}, {
  timestamps: true
});

// Prevent model recompilation
const Vendor = (mongoose.models && mongoose.models.Vendor) || mongoose.model('Vendor', VendorSchema);
export default Vendor;