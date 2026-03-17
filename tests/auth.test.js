import request from "supertest"

const BASE_URL = "http://localhost:3000/api"

describe("Auth API",()=>{

it("register user",async()=>{

const res = await request(BASE_URL)
.post("/auth/register")
.send({
email:`test${Date.now()}@test.com`,
password:"password123"
})

expect(res.statusCode).toBe(201)

})

})
