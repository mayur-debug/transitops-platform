import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import vehicleRoutes from './routes/vehicles.js'
import driverRoutes from './routes/drivers.js'
import tripRoutes from './routes/trips.js'
import userRoutes from './routes/users.js'
import maintenanceRoutes from './routes/maintenance.js'
import fuelLogRoutes from './routes/fuelLogs.js'
import expenseRoutes from './routes/expenses.js'

const app = express()
app.use(express.json())

// MongoDB Atlas Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected to Atlas!'))
  .catch((err) => console.log('Connection failed:', err))

// All Routes
app.use('/api/users', userRoutes)
app.use('/api/vehicles', vehicleRoutes)
app.use('/api/drivers', driverRoutes)
app.use('/api/trips', tripRoutes)
app.use('/api/maintenance', maintenanceRoutes)
app.use('/api/fuel-logs', fuelLogRoutes)
app.use('/api/expenses', expenseRoutes)

// Health Check
app.get('/', (req, res) => {
  res.json({ 
    message: 'TransitOps API is running!',
    status: 'alive',
    endpoints: [
      '/api/users',
      '/api/vehicles', 
      '/api/drivers',
      '/api/trips',
      '/api/maintenance',
      '/api/fuel-logs',
      '/api/expenses'
    ]
  })
})

app.listen(3000, () => {
  console.log('Server running on port 3000')
})