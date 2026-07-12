import express from 'express'
import Vehicle from '../models/Vehicle.js'

const router = express.Router()

// CREATE
router.post('/', async (req, res) => {
  try {
    const vehicle = new Vehicle(req.body)
    await vehicle.save()
    res.status(201).json({ message: 'Vehicle created!', vehicle })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// READ ALL
router.get('/', async (req, res) => {
  try {
    const vehicles = await Vehicle.find()
    res.json(vehicles)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// READ ONE
router.get('/:id', async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id)
    if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' })
    res.json(vehicle)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
    if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' })
    res.json({ message: 'Vehicle updated!', vehicle })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    await Vehicle.findByIdAndDelete(req.params.id)
    res.json({ message: 'Vehicle deleted!' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router