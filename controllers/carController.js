import * as carService from "../services/carService.js"

export const getCars = async(req,res)=>{

const cars = await carService.getCars()

res.json(cars)

}

export const createCar = async(req,res)=>{

const car = await carService.createCar(req.body)

res.status(201).json(car)

}
