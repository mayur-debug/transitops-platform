import mongoose from 'mongoose'
const maintenanceSchema = new mongoose.Schema({
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  maintenanceType: { type: String, enum: ['Routine Service', 'Repair', 'Tyre Change', 'Oil Change', 'Inspection'], required: true },
  description: { type: String },
  cost: { type: Number, required: true, min: 0 },
  startDate: { type: Date, required: true },
  endDate: { type: Date },
  status: { type: String, enum: ['Ongoing', 'Completed'], default: 'Ongoing' }
}, { timestamps: true })
export default mongoose.model('Maintenance', maintenanceSchema)