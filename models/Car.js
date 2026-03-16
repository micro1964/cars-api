import mongoose from "mongoose"

const carSchema = new mongoose.Schema({

brand:String,
model:String,
year:Number,
owner:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
}

})

export default mongoose.model("Car",carSchema)
