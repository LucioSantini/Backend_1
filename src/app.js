import express, { json } from "express";
import ProductManager from "./productManager.js";
import CartManager from "./cartManager.js";

const app = express();
app.use( express.json() )
const productManager = new ProductManager("./src/products.json")
const cartManager = new CartManager("./src/carts.json")

//enpoints products

app.get("/", (req, res)=> {
    res.json({ mensaje: "Hola desde la app"})
});

app.get("/api/products", async (req, res)=> {
    try {
        const products = await productManager.getProduct()

        res.status(200).json({ mensaje: "Lista de productos", products})
 
    } catch (error) {
        res.status(500).json({mensaje: error.message})
    }
});

app.get("/api/products/:pid", async (req, res)=> {
    try {
        const pid = req.params.pid

        const product = await productManager.getProductById(pid)

        res.status(200).json({ mensaje: "producto por ID", product})
 
    } catch (error) {
        res.status(500).json({mensaje: error.message})
    }
});

app.delete("/api/products/:pid", async(req, res)=>{
    try {
        const pid = req.params.pid

        const products = await productManager.deleteProductById(pid)
        res.status(200).json({mensaje: "producto eliminado", products})
        
    } catch (error) {
        res.status(500).json({mensaje: error.message})
    }
})

app.post("/api/products", async(req, res)=>{
    try {
        const newProduct = req.body

        const products = await productManager.addProduct(newProduct)
        res.status(201).json({ mensaje: "producto agregado", products})
    } catch (error) {
        res.status(500).json({mensaje: error.message})
    }
})

app.put("/api/products/:pid", async(req, res)=>{
    try {
        const pid = req.params.pid
        const updates = req.body

        const products = await productManager.setProductById(pid, updates)
        res.status(200).json({ mensaje: "producto modificado", products})
    } catch (error) {
        res.status(500).json({mensaje: error.message})
    }
})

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


app.listen(8080, () => {
    console.log("Servidor iniciado en el puerto 8080")
});