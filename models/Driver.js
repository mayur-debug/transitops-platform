import mongoose from 'mongoose'
const driverSchema = new mongoose.Schema({
  driverName: { type: String, required: true },
  licenseNumber: { type: String, required: true, unique: true, uppercase: true },
  licenseExpiry: { type: Date, required: true },
  phone: { type: String, required: true },
  safetyScore: { type: Number, default: 100, min: 0, max: 100 },
  status: { type: String, enum: ['Available', 'On Trip', 'Off Duty', 'Suspended'], default: 'Available' }
}, { timestamps: true })
export default mongoose.model('Driver', driverSchema)