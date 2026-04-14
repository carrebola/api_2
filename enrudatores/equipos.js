import express from "express"
import { getEquipos} from "../controladores/equipos.js"

const equiposRouter = express.Router()

equiposRouter.get("/", getEquipos)

export default equiposRouter
