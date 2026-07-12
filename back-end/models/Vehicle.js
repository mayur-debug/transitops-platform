import mongoose from 'mongoose'
const vehicleSchema = new mongoose.Schema({
  registrationNumber: { type: String, required: true, unique: true, uppercase: true },
  vehicleName: { type: String, required: true },
  vehicleType: { type: String, enum: ['Truck', 'Tanker', 'Trailer', 'Mini Truck', 'Container'], required: true },
  maxLoadCapacity: { type: Number, required: true, min: 0 },
  odometer: { type: Number, default: 0 },
  acquisitionCost: { type: Number, required: true },
  status: { type: String, enum: ['Available', 'On Trip', 'In Shop', 'Retired'], default: 'Available' }
}, { timestamps: true })
export default mongoose.model('Vehicle', vehicleSchema)