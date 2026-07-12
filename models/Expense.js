import mongoose from 'mongoose'
const expenseSchema = new mongoose.Schema({
  relatedTo: { type: String, enum: ['Trip', 'Vehicle', 'Driver', 'General'], required: true },
  trip: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', default: null },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', default: null },
  expenseType: { type: String, enum: ['Fuel', 'Maintenance', 'Toll', 'Driver Payment', 'Insurance', 'Other'], required: true },
  amount: { type: Number, required: true, min: 0 },
  description: { type: String },
  expenseDate: { type: Date, default: Date.now }
}, { timestamps: true })
export default mongoose.model('Expense', expenseSchema)