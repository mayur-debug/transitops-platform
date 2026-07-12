import mongoose from 'mongoose'
const tripSchema = new mongoose.Schema({
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  driver: { type: mongoose.Schema.Types.ObjectId, ref: 'Driver', required: true },
  source: { type: String, required: true },
  destination: { type: String, required: true },
  cargoWeight: { type: Number, required: true, min: 0 },
  distance: { type: Number, required: true, min: 0 },
  tripStatus: { type: String, enum: ['Draft', 'Dispatched', 'Completed', 'Cancelled'], default: 'Draft' },
  startTime: { type: Date },
  endTime: { type: Date }
}, { timestamps: true })
export default mongoose.model('Trip', tripSchema)