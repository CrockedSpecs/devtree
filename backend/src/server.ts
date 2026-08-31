import express from 'express'  // ESM ecmascript modules

import 'dotenv/config'
import router from './router'
import { connectDB } from './config/db'

const app = express()



//leer datos de forms
app.use(express.json())
app.use('/', router)
connectDB()

export default app