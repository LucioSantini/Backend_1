import express from "express"
import ProductManager from "../productManager.js";

const viewRouter = express.Router()

const productManager = new ProductManager("./src/products.json")

viewRouter.get("/", async (req, res)=> {

    try {
        const products = await productManager.getProduct()
        res.render("home",  {products})

    } catch (error) {
        res.render("error", {error})
    }
    
});

viewRouter.get("/realtimeproducts", async (req, res)=>{
    try {
        const products = await productManager.getProduct()
        res.render("realtimeproducts",  {products})

    } catch (error) {
        res.render("error", {error})
    }
})

export default viewRouter