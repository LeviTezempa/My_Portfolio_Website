import express from 'express'
import cookieParser from 'cookie-parser'
import compress from 'compression'
import cors from 'cors'
import helmet from 'helmet'
import { fileURLToPath } from 'node:url'
import config from '../config/config.js'
import userRoutes from './routes/user.routes.js'
import authRoutes from "./routes/auth.routes.js";
import contactRoutes from './routes/contact.routes.js'
import projectRoutes from './routes/project.routes.js'
import educationRoutes from './routes/qualification.routes.js'
import serviceRoutes from './routes/service.routes.js'



const app = express()
const clientDist = fileURLToPath(new URL('../client/dist/', import.meta.url))

app.use(cors({
 origin: config.clientOrigins,
 credentials: true,
}))
app.use(helmet())
app.use(compress())
app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(clientDist, { index: false }))
app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok' })
})
app.use('/', userRoutes)
app.use('/', authRoutes)
app.use('/', contactRoutes)
app.use('/', projectRoutes)
app.use('/', educationRoutes)
app.use('/', serviceRoutes)
app.use((req, res, next) => {
  if (
    req.method !== 'GET' ||
    req.path.startsWith('/api/') ||
    req.path.startsWith('/auth/')
  ) {
    return next()
  }

  return res.sendFile(fileURLToPath(new URL('../client/dist/index.html', import.meta.url)), (error) => {
    if (error) next(error)
  })
})

export default app
