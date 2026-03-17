import express from "express"
import cors from "cors"
import helmet from "helmet"
import session from "express-session"
import dotenv from "dotenv"

import carRoutes from "./routes/carRoutes.js"
import authRoutes from "./routes/authRoutes.js"

import requestLogger from "./middleware/requestLogger.js"
import errorHandler from "./middleware/errorHandler.js"
import rateLimiter from "./middleware/rateLimiter.js"


dotenv.config()

const app = express()

app.use(express.json())
app.use(cors())
app.use(helmet())

app.use(session({
secret: process.env.SESSION_SECRET,
resave:false,
saveUninitialized:false
}))

app.use(requestLogger)
app.use(rateLimiter)

app.use("/api/cars", carRoutes)
app.use("/api/auth", authRoutes)

app.use(errorHandler)

export default app
