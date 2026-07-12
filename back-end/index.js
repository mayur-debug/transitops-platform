import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'

const app = express()
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/transitops_db')
  .then(() => console.log('MongoDB Connected!'))
  .catch((err) => console.log('Connection failed:', err))

app.get('/', (req, res) => {
  res.json({ message: 'TransitOps API is running!' })
})

app.listen(3000, () => {
  console.log('Server running on port 3000')
})