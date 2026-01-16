import express from "express"
// import ProductManager from "../productManager.js";
import Product from "../model/product.model.js";

const viewRouter = express.Router()

//const productManager = new ProductManager("./src/products.json")

viewRouter.get("/", async (req, res)=> {

    try {
        const { limit = 10, page = 1} = req.query

        const productData = await Product.paginate({}, { limit, page, lean: true})
        const products = productData.docs
        delete productData.docs

        const links = []

        for(let index = 1; index <= productData.totalPages; index++){
            links.push({ text: index, link: `?limit=${limit}&page=${index}` })
        }

        res.render("home", { products, links })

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