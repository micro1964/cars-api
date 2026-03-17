import jwt from "jsonwebtoken"
import * as userService from "../services/userService.js"

export const register = async(req,res,next)=>{

try{
    const user = await userService.registerUser(req.body)
    res.status(201).json(user)
}
catch(err){
    next(err)
}
}

export const login = async(req,res,next)=>{

try{
    const user = await userService.loginUser(
    req.body.email,
    req.body.password
    )

    const token = jwt.sign(
    {id:user._id},
    process.env.JWT_SECRET,
    {expiresIn:"1h"}
    )

    res.json({token})
}
catch(err){
    next(err)
}
}
