import Car from "../models/Car.js"

export const getCars = ()=>Car.find()

export const createCar = (data)=>new Car(data).save()
