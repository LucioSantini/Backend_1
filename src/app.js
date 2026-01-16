import express, { json } from "express";
import http from "http"
import ProductManager from "./productManager.js";
import CartManager from "./cartManager.js";
import { engine } from "express-handlebars";
import viewRouter from "./routes/views.router.js";
import productRouter from "./routes/products.router.js";
import cartRouter from "./routes/carts.router.js";
import { Server } from "socket.io"
import connectMongoDB from "./config/db.js";
import dotenv from "dotenv"
import __dirname from "../dirname.js";
import { errorHandler } from "./middlewares/error.middleware.js";


dotenv.config({ path: __dirname + "/.env" })

const app = express();
const PORT = process.env.PORT
app.use( express.static(__dirname + "public"))
app.use( express.urlencoded({ extended: true }) )
app.use( express.json() )

app.engine("handlebars", engine())
app.set("view engine", "handlebars")
app.set("views", __dirname + "/src/views")

connectMongoDB()

const server = http.createServer(app)

const io = new Server(server)


app.set("io", io)


const productManager = new ProductManager("./src/products.json")
const cartManager = new CartManager("./src/carts.json")

//enpoints products

app.use("/", viewRouter)

app.use("/api/products", productRouter)

//enpoints carts

app.use("/api/carts", cartRouter)

app.use(errorHandler)

io.on("connection", (socket)=> {
    console.log("nuevo usuario conectado")

})

server.listen(PORT, () => {
    console.log("Servidor iniciado en el puerto 8080")
});

