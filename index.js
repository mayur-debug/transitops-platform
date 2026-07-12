import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import userRoutes from './routes/users.js'
import vehicleRoutes from './routes/vehicles.js'
import driverRoutes from './routes/drivers.js'
import tripRoutes from './routes/trips.js'
import maintenanceRoutes from './routes/maintenance.js'
import fuelLogRoutes from './routes/fuelLogs.js'
import expenseRoutes from './routes/expenses.js'

const app = express()
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/transitops_db')
  .then(() => console.log('MongoDB Connected!'))
  .catch((err) => console.log('Connection failed:', err))

app.use('/api/users', userRoutes)
app.use('/api/vehicles', vehicleRoutes)
app.use('/api/drivers', driverRoutes)
app.use('/api/trips', tripRoutes)
app.use('/api/maintenance', maintenanceRoutes)
app.use('/api/fuel-logs', fuelLogRoutes)
app.use('/api/expenses', expenseRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'TransitOps API is running!' })
})

app.listen(3000, () => {
  console.log('Server running on port 3000')
})