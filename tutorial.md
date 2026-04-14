#Instrucciones

1. npm init
2. node index.js
3. script package.json
4. npm i express
5. npm i nodemon
6. importamos express y creamos variable con return de express()
7. cambiamos a type "module"
8. variables de entorno
    - instalamos dotenv
    - import dotenv from "dotenv"
    - llamamos a dotenv.config()
9. creamos endpoint de lectura de raiz con get
    - app.get(ruta, funcion req,res --> res.send ; res.json({}))
10. creamos enrutador de /api
    - utilizamos middleware use app.use(endpoint, enrutador)
    - creamos archivo ruta equiposRouter.js y creamos enrutador 
        - importamos express
        - creamos router con equiposRouter = express.Router()
        - cremos peticiones get/post eetc con equiposRouter.get()...
        - exportamos equiposRouter
11. Creamos controladores
