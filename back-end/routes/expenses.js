import express from 'express'
import Expense from '../models/Expense.js'

const router = express.Router()

// CREATE
router.post('/', async (req, res) => {
  try {
    const expense = new Expense(req.body)
    await expense.save()
    res.status(201).json({ message: 'Expense created!', expense })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// READ ALL
router.get('/', async (req, res) => {
  try {
    const expenses = await Expense.find()
      .populate('trip', 'source destination')
      .populate('vehicle', 'vehicleName registrationNumber')
    res.json(expenses)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// READ ONE
router.get('/:id', async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id)
    if (!expense) return res.status(404).json({ error: 'Expense not found' })
    res.json(expense)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const expense = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
    if (!expense) return res.status(404).json({ error: 'Expense not found' })
    res.json({ message: 'Expense updated!', expense })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id)
    res.json({ message: 'Expense deleted!' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router