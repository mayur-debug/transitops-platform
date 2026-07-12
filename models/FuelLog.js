import mongoose from 'mongoose'
const fuelLogSchema = new mongoose.Schema({
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  trip: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', default: null },
  quantity: { type: Number, required: true, min: 0 },
  pricePerLitre: { type: Number, required: true, min: 0 },
  totalCost: { type: Number, required: true, min: 0 },
  odometerReading: { type: Number, required: true },
  fuelDate: { type: Date, default: Date.now }
}, { timestamps: true })
export default mongoose.model('FuelLog', fuelLogSchema)