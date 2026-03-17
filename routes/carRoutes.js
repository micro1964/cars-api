import express from "express"
import * as carController from "../../controllers/carController.js"
import authMiddleware from "../../middleware/authMiddleware.js"

const router = express.Router()

router.get("/",carController.getCars)

router.post("/",authMiddleware,carController.createCar)

export default router
