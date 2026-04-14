import equiposRouter from "./enrudatores/equipos.js"
import dotenv from "dotenv"
import express from "express"
import cors from "cors"

app.use(cors())

const app = express()

dotenv.config()


const PORT = process.env.PORT || 3010

app.get("/", (req,res)=>{
    console.log("get a raiz)")
    res.send("Hello World")
})

app.use("/equipos", equiposRouter)

app.listen(PORT,()=>{
    console.log("Server is running on port "+PORT)
})


