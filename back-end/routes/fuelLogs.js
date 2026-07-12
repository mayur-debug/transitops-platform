import express from 'express'
import FuelLog from '../models/FuelLog.js'

const router = express.Router()

// CREATE
router.post('/', async (req, res) => {
  try {
    // Auto calculate total cost
    const { quantity, pricePerLitre } = req.body
    req.body.totalCost = quantity * pricePerLitre

    const log = new FuelLog(req.body)
    await log.save()
    res.status(201).json({ message: 'Fuel log created!', log })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// READ ALL
router.get('/', async (req, res) => {
  try {
    const logs = await FuelLog.find()
      .populate('vehicle', 'vehicleName registrationNumber')
      .populate('trip', 'source destination')
    res.json(logs)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// READ ONE
router.get('/:id', async (req, res) => {
  try {
    const log = await FuelLog.findById(req.params.id)
      .populate('vehicle')
    if (!log) return res.status(404).json({ error: 'Log not found' })
    res.json(log)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    if (req.body.quantity && req.body.pricePerLitre) {
      req.body.totalCost = req.body.quantity * req.body.pricePerLitre
    }
    const log = await FuelLog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
    if (!log) return res.status(404).json({ error: 'Log not found' })
    res.json({ message: 'Fuel log updated!', log })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    await FuelLog.findByIdAndDelete(req.params.id)
    res.json({ message: 'Fuel log deleted!' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router