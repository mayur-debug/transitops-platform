import express from 'express'
import Driver from '../models/Driver.js'

const router = express.Router()

// CREATE
router.post('/', async (req, res) => {
  try {
    const driver = new Driver(req.body)
    await driver.save()
    res.status(201).json({ message: 'Driver created!', driver })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// READ ALL
router.get('/', async (req, res) => {
  try {
    const drivers = await Driver.find()
    res.json(drivers)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// READ ONE
router.get('/:id', async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id)
    if (!driver) return res.status(404).json({ error: 'Driver not found' })
    res.json(driver)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const driver = await Driver.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
    if (!driver) return res.status(404).json({ error: 'Driver not found' })
    res.json({ message: 'Driver updated!', driver })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    await Driver.findByIdAndDelete(req.params.id)
    res.json({ message: 'Driver deleted!' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router