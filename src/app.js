import express, { json } from "express";
import http from "http"
import ProductManager from "./productManager.js";
import CartManager from "./cartManager.js";
import { engine } from "express-handlebars";
import viewRouter from "./routes/views.router.js";
import productRouter from "./routes/products.router.js";
import { Server } from "socket.io"

const app = express();
app.use( express.static("public"))
app.use( express.urlencoded({ extended: true }) )
app.use( express.json() )

app.engine("handlebars", engine())
app.set("view engine", "handlebars")
app.set("views", "./src/views")

const server = http.createServer(app)

const io = new Server(server)


app.set("io", io)


const productManager = new ProductManager("./src/products.json")
const cartManager = new CartManager("./src/carts.json")

//enpoints products

app.use("/", viewRouter)

app.use("/api/products", productRouter)

//enpoints carts

app.post("/api/carts", async(req, res)=>{
    try {
        const carts = await cartManager.addCart()
        res.status(201).json({ mensaje: "carrito creado", carts})
        
    } catch (error) {
        res.status(500).json({mensaje: error.message})
    }
})

app.post("/api/carts/:cid/product/:pid", async(req, res)=>{
    try {
        const cid = req.params.cid
        const pid = parseInt(req.params.pid)
        const quantity = req.body.quantity

        const carts = await cartManager.addProductInCart(cid, pid, quantity)
        res.status(200).json({mensaje: "Nuevo producto añadido", carts})
    } catch (error) {
        res.status(500).json({mensaje: error.message})
    }
})

app.get("/api/carts/:cid", async(req, res)=>{
    try {
        const cid = req.params.cid

        const products = await cartManager.getProductsInCartById(cid)
        res.status(200).json({mensaje: "lista de productos", products})

    } catch (error) {
        res.status(500).json({mensaje: error.message})
    }
})

io.on("connection", (socket)=> {
    console.log("nuevo usuario conectado")

})

server.listen(8080, () => {
    console.log("Servidor iniciado en el puerto 8080")
});