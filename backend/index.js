require('dotenv').config()
const express = require('express')
const cors = require('cors')

const connectDB = require('./connect/dbConnect')
const productRoutes = require("./routes/productRoutes")

const server = express()
connectDB()

server.use(cors())
server.use(express.json())

server.use("/api/products", productRoutes)

const PORT = process.env.PORT || 3000 
server.listen(PORT, () => console.log("Server running at http://localhost:" + PORT))
