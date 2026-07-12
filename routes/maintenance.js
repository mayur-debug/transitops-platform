import express from 'express'
import Maintenance from '../models/Maintenance.js'
import Vehicle from '../models/Vehicle.js'
const router = express.Router()
router.post('/', async (req, res) => {
  try {
    const maintenance = new Maintenance(req.body)
    await maintenance.save()
    await Vehicle.findByIdAndUpdate(req.body.vehicle, { status: 'In Shop' })
    res.status(201).json({ message: 'Maintenance started!', maintenance })
  } catch (err) { res.status(400).json({ error: err.message }) }
})
router.get('/', async (req, res) => {
  try {
    const records = await Maintenance.find().populate('vehicle', 'vehicleName registrationNumber')
    res.json(records)
  } catch (err) { res.status(500).json({ error: err.message }) }
})
router.get('/:id', async (req, res) => {
  try {
    const record = await Maintenance.findById(req.params.id).populate('vehicle')
    if (!record) return res.status(404).json({ error: 'Record not found' })
    res.json(record)
  } catch (err) { res.status(500).json({ error: err.message }) }
})
router.put('/:id/complete', async (req, res) => {
  try {
    const record = await Maintenance.findByIdAndUpdate(req.params.id, { status: 'Completed', endDate: new Date() }, { new: true })
    if (!record) return res.status(404).json({ error: 'Record not found' })
    await Vehicle.findByIdAndUpdate(record.vehicle, { status: 'Available' })
    res.json({ message: 'Maintenance completed!', record })
  } catch (err) { res.status(400).json({ error: err.message }) }
})
router.put('/:id', async (req, res) => {
  try {
    const record = await Maintenance.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!record) return res.status(404).json({ error: 'Record not found' })
    res.json({ message: 'Maintenance updated!', record })
  } catch (err) { res.status(400).json({ error: err.message }) }
})
router.delete('/:id', async (req, res) => {
  try {
    await Maintenance.findByIdAndDelete(req.params.id)
    res.json({ message: 'Maintenance deleted!' })
  } catch (err) { res.status(500).json({ error: err.message }) }
})
export default router