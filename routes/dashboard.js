import express from 'express'
import Vehicle from '../models/Vehicle.js'
import Driver from '../models/Driver.js'
import Trip from '../models/Trip.js'

const router = express.Router()

router.get('/stats', async (req, res) => {
  try {
    const [totalVehicles, totalDrivers, totalTrips, activeTrips, availableVehicles] = await Promise.all([
      Vehicle.countDocuments(),
      Driver.countDocuments(),
      Trip.countDocuments(),
      Trip.countDocuments({ tripStatus: 'Dispatched' }),
      Vehicle.countDocuments({ status: 'Available' })
    ])

    res.json({
      totalVehicles,
      totalDrivers,
      totalTrips,
      activeTrips,
      availableVehicles
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router