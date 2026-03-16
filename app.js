import express from "express"
import cors from "cors"
import helmet from "helmet"
import session from "express-session"

import carRoutes from "./routes/v1/carRoutes.js"
import authRoutes from "./routes/v1/authRoutes.js"

import requestLogger from "./middleware/requestLogger.js"
import errorHandler from "./middleware/errorHandler.js"
import rateLimiter from "./middleware/rateLimiter.js"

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

app.use("/api/v1/cars", carRoutes)
app.use("/api/v1/auth", authRoutes)

app.use(errorHandler)

export default app
