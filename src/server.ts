import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './config/db'
import cors from 'cors'
import { corsConfig } from './config/cors'
import authRoutes from './routes/authRoutes'
import projectRouter from './routes/projectRouter'

dotenv.config()
connectDB()

const app = express()
app.use(cors(corsConfig))

//Habilitar Formato
app.use(express.json())

//Router 
app.use('/api/auth', authRoutes)
app.use('/api/projects', projectRouter)

export default app