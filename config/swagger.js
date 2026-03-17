import swaggerJsdoc from "swagger-jsdoc"

const options = {

definition:{
openapi:"3.0.0",
info:{
title:"Car API",
version:"1.0.0"
},
servers:[
{
url:"http://localhost:3000/api"
}
]
},

apis:["./routes/*.js"]

}

export default swaggerJsdoc(options)
