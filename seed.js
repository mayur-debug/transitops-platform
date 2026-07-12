import mongoose from 'mongoose'
import Vehicle from './models/Vehicle.js'
import Driver from './models/Driver.js'
import User from './models/User.js'

await mongoose.connect('mongodb://127.0.0.1:27017/transitops_db')
console.log('Connected!')

await Vehicle.deleteMany()
await Driver.deleteMany()
await User.deleteMany()
console.log('Cleared old data!')

await User.insertMany([
  { name: 'Raj Patel', email: 'raj@transitops.com', password: 'password123', role: 'Fleet Manager' },
  { name: 'Amit Shah', email: 'amit@transitops.com', password: 'password123', role: 'Driver' },
  { name: 'Priya Mehta', email: 'priya@transitops.com', password: 'password123', role: 'Safety Officer' },
  { name: 'Neha Joshi', email: 'neha@transitops.com', password: 'password123', role: 'Financial Analyst' }
])
console.log('Users seeded!')

await Vehicle.insertMany([
  { registrationNumber: 'GJ06AB1234', vehicleName: 'Tata Prima 4028', vehicleType: 'Truck', maxLoadCapacity: 40000, odometer: 45000, acquisitionCost: 2500000, status: 'Available' },
  { registrationNumber: 'GJ06CD5678', vehicleName: 'Ashok Leyland 2518', vehicleType: 'Trailer', maxLoadCapacity: 25000, odometer: 32000, acquisitionCost: 1800000, status: 'Available' },
  { registrationNumber: 'GJ06EF9012', vehicleName: 'Mahindra Blazo', vehicleType: 'Tanker', maxLoadCapacity: 20000, odometer: 28000, acquisitionCost: 2000000, status: 'In Shop' },
  { registrationNumber: 'GJ06GH3456', vehicleName: 'Eicher Pro 6016', vehicleType: 'Mini Truck', maxLoadCapacity: 6000, odometer: 15000, acquisitionCost: 1200000, status: 'Available' },
  { registrationNumber: 'GJ06IJ7890', vehicleName: 'BharatBenz 2823', vehicleType: 'Container', maxLoadCapacity: 28000, odometer: 52000, acquisitionCost: 2200000, status: 'On Trip' }
])
console.log('Vehicles seeded!')

await Driver.insertMany([
  { driverName: 'Ramesh Kumar', licenseNumber: 'GJ0620190012345', licenseExpiry: new Date('2027-06-15'), phone: '+91-9876543210', safetyScore: 95, status: 'Available' },
  { driverName: 'Suresh Patel', licenseNumber: 'GJ0620180054321', licenseExpiry: new Date('2026-12-31'), phone: '+91-9876543211', safetyScore: 88, status: 'On Trip' },
  { driverName: 'Mahesh Singh', licenseNumber: 'GJ0620210098765', licenseExpiry: new Date('2028-03-20'), phone: '+91-9876543212', safetyScore: 92, status: 'Available' },
  { driverName: 'Dinesh Verma', licenseNumber: 'GJ0620170043210', licenseExpiry: new Date('2025-01-01'), phone: '+91-9876543213', safetyScore: 75, status: 'Suspended' },
  { driverName: 'Rakesh Sharma', licenseNumber: 'GJ0620220087654', licenseExpiry: new Date('2029-08-10'), phone: '+91-9876543214', safetyScore: 98, status: 'Available' }
])
console.log('Drivers seeded!')

console.log('All seed data ready!')
await mongoose.disconnect()