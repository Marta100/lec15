
const express = require("express")
const cors = require("cors")
const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

const users = []
let nextId = 1

function validateUserData(data, forUpdate = false) {
  const errors = []

  if (!forUpdate || Object.prototype.hasOwnProperty.call(data, "name")) {
    if (!data.name || typeof data.name !== "string" || !data.name.trim()) {
      errors.push("name არის აუცილებელი და უნდა იყოს ტექსტი")
    }
  }

  if (!forUpdate || Object.prototype.hasOwnProperty.call(data, "age")) {
    if (data.age === undefined || data.age === null || typeof data.age !== "number") {
      errors.push("age არის აუცილებელი და უნდა იყოს ციფრი")
    } else if (data.age < 10 || data.age > 30) {
      errors.push("age უნდა იყოს 10-დან 30-მდე")
    }
  }

  if (Object.prototype.hasOwnProperty.call(data, "email")) {
    if (data.email !== undefined && data.email !== null && typeof data.email !== "string") {
      errors.push("email უნდა იყოს სტრინგი")
    }
  }

  if (Object.prototype.hasOwnProperty.call(data, "eyecolor")) {
    if (data.eyecolor !== undefined && data.eyecolor !== null && typeof data.eyecolor !== "string") {
      errors.push("eyecolor უნდა იყოს სტრინგი")
    }
  }

  return errors
}

app.get("/", (req, res) => {
  res.json({ message: "server is running" })
})

app.get("/users", (req, res) => {
  const page = Number(req.query.page) || 1
  const limit = Number(req.query.limit) || 5
  const start = (page - 1) * limit
  const end = start + limit

  res.json({
    page,
    limit,
    total: users.length,
    users: users.slice(start, end),
  })
})

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id)
  const user = users.find((u) => u.id === id)

  if (!user) {
    return res.status(404).json({ message: "User ასეთი id-ით ვერ მოიძებნა", data: null })
  }

  res.json({ message: "User gevonden successfully", data: user })
})

app.post("/users", (req, res) => {
  const data = req.body
  const errors = validateUserData(data)

  if (errors.length) {
    return res.status(400).json({ errors })
  }

  const user = {
    id: nextId++,
    name: data.name.trim(),
    age: data.age,
    email: data.email ? String(data.email).trim() : undefined,
    eyecolor: data.eyecolor ? String(data.eyecolor).trim() : undefined,
  }

  users.push(user)
  res.status(201).json({ message: "added successfully", data: user })
})

app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id)
  const user = users.find((u) => u.id === id)

  if (!user) {
    return res.status(404).json({ message: "User ასეთი id-ით ვერ მოიძებნა", data: null })
  }

  const data = req.body
  const errors = validateUserData(data, true)

  if (errors.length) {
    return res.status(400).json({ errors })
  }

  if (Object.prototype.hasOwnProperty.call(data, "name")) {
    user.name = String(data.name).trim()
  }
  if (Object.prototype.hasOwnProperty.call(data, "age")) {
    user.age = data.age
  }
  if (Object.prototype.hasOwnProperty.call(data, "email")) {
    user.email = data.email ? String(data.email).trim() : undefined
  }
  if (Object.prototype.hasOwnProperty.call(data, "eyecolor")) {
    user.eyecolor = data.eyecolor ? String(data.eyecolor).trim() : undefined
  }

  res.json({ message: "updated successfully", data: user })
})

app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id)
  const index = users.findIndex((u) => u.id === id)

  if (index === -1) {
    return res.status(404).json({ message: "User ასეთი id-ით ვერ მოიძებნება" })
  }

  const deletedUser = users.splice(index, 1)[0]
  res.json({ message: "deleted successfully", data: deletedUser })
})

app.get("/secret", (req, res) => {
  const secretKey = req.headers.secretkey

  if (!secretKey || secretKey !== "12345") {
    return res.status(401).json({ message: "unAuth", data: "am informacias ver gagatan samwuxarod" })
  }

  res.json({ message: "secret data", data: "100000000$" })
})

app.listen(PORT, () => {
  console.log(`server running on http://localhost:${PORT}`)
})
