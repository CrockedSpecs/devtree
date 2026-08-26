import express from 'express'  // ESM ecmascript modules
import router from './router'

const app = express()

//leer datos de forms
app.use(express.json())
app.use('/', router)

export default app