import express from 'express'
import Trip from '../models/Trip.js'
import Vehicle from '../models/Vehicle.js'
import Driver from '../models/Driver.js'
const router = express.Router()
router.post('/', async (req, res) => {
  try {
    const { vehicle, driver, cargoWeight } = req.body
    const vehicleDoc = await Vehicle.findById(vehicle)
    if (!vehicleDoc) return res.status(404).json({ error: 'Vehicle not found' })
    if (vehicleDoc.status !== 'Available') return res.status(400).json({ error: 'Vehicle is not available' })
    const driverDoc = await Driver.findById(driver)
    if (!driverDoc) return res.status(404).json({ error: 'Driver not found' })
    if (driverDoc.status !== 'Available') return res.status(400).json({ error: 'Driver is not available' })
    if (new Date(driverDoc.licenseExpiry) < new Date()) return res.status(400).json({ error: 'Driver license expired' })
    if (cargoWeight > vehicleDoc.maxLoadCapacity) return res.status(400).json({ error: 'Cargo exceeds capacity' })
    const trip = new Trip(req.body)
    await trip.save()
    res.status(201).json({ message: 'Trip created!', trip })
  } catch (err) { res.status(400).json({ error: err.message }) }
})
router.get('/', async (req, res) => {
  try {
    const filter = {}
    if (req.query.status) filter.tripStatus = req.query.status

    const trips = await Trip.find(filter)
      .populate('vehicle', 'vehicleName registrationNumber')
      .populate('driver', 'driverName phone')
    res.json(trips)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})
router.get('/:id', async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id).populate('vehicle').populate('driver')
    if (!trip) return res.status(404).json({ error: 'Trip not found' })
    res.json(trip)
  } catch (err) { res.status(500).json({ error: err.message }) }
})
router.put('/:id/dispatch', async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id)
    if (!trip) return res.status(404).json({ error: 'Trip not found' })
    if (trip.tripStatus !== 'Draft') return res.status(400).json({ error: 'Only Draft trips can be dispatched' })
    trip.tripStatus = 'Dispatched'
    trip.startTime = new Date()
    await trip.save()
    await Vehicle.findByIdAndUpdate(trip.vehicle, { status: 'On Trip' })
    await Driver.findByIdAndUpdate(trip.driver, { status: 'On Trip' })
    res.json({ message: 'Trip dispatched!', trip })
  } catch (err) { res.status(400).json({ error: err.message }) }
})
router.put('/:id/complete', async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id)
    if (!trip) return res.status(404).json({ error: 'Trip not found' })
    if (trip.tripStatus !== 'Dispatched') return res.status(400).json({ error: 'Only Dispatched trips can be completed' })
    trip.tripStatus = 'Completed'
    trip.endTime = new Date()
    await trip.save()
    await Vehicle.findByIdAndUpdate(trip.vehicle, { status: 'Available' })
    await Driver.findByIdAndUpdate(trip.driver, { status: 'Available' })
    res.json({ message: 'Trip completed!', trip })
  } catch (err) { res.status(400).json({ error: err.message }) }
})
router.put('/:id/cancel', async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id)
    if (!trip) return res.status(404).json({ error: 'Trip not found' })
    trip.tripStatus = 'Cancelled'
    await trip.save()
    await Vehicle.findByIdAndUpdate(trip.vehicle, { status: 'Available' })
    await Driver.findByIdAndUpdate(trip.driver, { status: 'Available' })
    res.json({ message: 'Trip cancelled!', trip })
  } catch (err) { res.status(400).json({ error: err.message }) }
})
export default router