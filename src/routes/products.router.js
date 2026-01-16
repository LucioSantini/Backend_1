import express from "express"
import ProductManager from "../productManager.js";
import uploader from "../utils/uploader.js";
import Product from "../model/product.model.js";
import { getALLProducts, addProduct, setProductById, deleteProductById, getProductById } from "../controllers/products.controller.js"

const productRouter = express.Router()

//const productManager = new ProductManager("./src/products.json")

productRouter.get("/", getALLProducts);

productRouter.get("/:pid", getProductById);

productRouter.delete("/:pid", deleteProductById)

productRouter.post("/", uploader.single("file") , addProduct)

productRouter.put("/:pid", setProductById)

export default productRouter