import express from "express"
import ProductManager from "../productManager.js";
import uploader from "../utils/uploader.js";

const productRouter = express.Router()

const productManager = new ProductManager("./src/products.json")

productRouter.get("/", async (req, res)=> {
    try {
        const products = await productManager.getProduct()

        res.status(200).json({ mensaje: "Lista de productos", products})
 
    } catch (error) {
        res.status(500).json({mensaje: error.message})
    }
});

productRouter.get("/:pid", async (req, res)=> {
    try {
        const pid = req.params.pid

        const product = await productManager.getProductById(pid)

        res.status(200).json({ mensaje: "producto por ID", product})
 
    } catch (error) {
        res.status(500).json({mensaje: error.message})
    }
});

productRouter.delete("/:pid", async(req, res)=>{
    try {
        const pid = req.params.pid

        await productManager.deleteProductById(pid)

        const io = req.app.get("io")
        const products = await productManager.getProduct()

        io.emit("broadcast new product", products)

        res.redirect("/realtimeproducts")
        
    } catch (error) {
        res.status(500).json({mensaje: error.message})
    }
})

productRouter.post("/", uploader.single("file") ,async(req, res)=>{
    try {
        const title = req.body.title
        const price = req.body.price
        const description = req.body.description
        const thumbnail = "/img/" + req.file.filename

        await productManager.addProduct({title, description, price, thumbnail})

        const io = req.app.get("io")
        const products = await productManager.getProduct()

        io.emit("broadcast new product", products)

        res.redirect("/realtimeproducts")

    } catch (error) {
        res.status(500).render("error", {error})
    }
})

productRouter.put("/:pid", async(req, res)=>{
    try {
        const pid = req.params.pid
        const updates = req.body

        const products = await productManager.setProductById(pid, updates)
        res.status(200).json({ mensaje: "producto modificado", products})
    } catch (error) {
        res.status(500).json({mensaje: error.message})
    }
})

export default productRouter