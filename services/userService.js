import User from "../models/User.js"
import bcrypt from "bcryptjs"

export const registerUser = async(data)=>{

const hashed = await bcrypt.hash(data.password,10)

const user = new User({
email:data.email,
password:hashed
})

return user.save()

}

export const loginUser = async(email,password)=>{

const user = await User.findOne({email})

if(!user) throw new Error("Invalid credentials")

const match = await bcrypt.compare(password,user.password)

if(!match) throw new Error("Invalid credentials")

return user

}
