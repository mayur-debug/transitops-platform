import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import vehicleRoutes from './routes/vehicles.js'
import driverRoutes from './routes/drivers.js'
import tripRoutes from './routes/trips.js'
import userRoutes from './routes/users.js'
import maintenanceRoutes from './routes/maintenance.js'
import fuelLogRoutes from './routes/fuelLogs.js'
import expenseRoutes from './routes/expenses.js'
import dashboardRoutes from './routes/dashboard.js'

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected!'))
  .catch((err) => console.log('Connection failed:', err))

app.use('/api/vehicles', vehicleRoutes)
app.use('/api/drivers', driverRoutes)
app.use('/api/trips', tripRoutes)
app.use('/api/users', userRoutes)
app.use('/api/maintenance', maintenanceRoutes)
app.use('/api/fuel-logs', fuelLogRoutes)
app.use('/api/expenses', expenseRoutes)
app.use('/api/dashboard', dashboardRoutes)
console.log('Dashboard route registered')

app.get('/', (req, res) => {
  res.json({ message: 'TransitOps API is running!' })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: err.message })
})

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on port ${process.env.PORT || 3000}`)
})