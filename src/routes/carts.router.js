import express from "express";
import Cart from "../model/cart.model.js";

const cartRouter = express.Router()

cartRouter.post("/", async(req, res) =>{
    try {
        const cart = await Cart.create({})
        res.status(201).json({ status: "success", payload: cart })
    } catch (error) {
        res.status(500).json({ status: "error", message: "error al crear carrito " + error})
    }
})

cartRouter.post("/:cid/product/:pid", async(req, res) => {
    try {
        const { cid, pid } = req.params
        const { quantity } = req.body

        const updatedCart = await Cart.findByIdAndUpdate(cid, { $push: { Products: { product: pid, quantity } }}, { new: true, runValidators: true })

        res.status(200).json({ status: "success", payload: updatedCart })
    } catch (error) {
       res.status(500).json({ status: "error", message: "error al agregar producto al carrito " + error})
    }
})

cartRouter.get("/:cid", async(req, res) => {
    try {
        const cid = req.params.cid
        const cart = await Cart.findById(cid).populate("Products.product")

        if(!cart) return res.status(404).json({ status: "error", message: "carrito no encontrado" })
        
        res.status(200).json({ status: "success", payload: cart.Products })
        
    } catch (error) {
        res.status(500).json({ status: "error", message: "error al buscar carrito" + error})
    }
})

cartRouter.delete("/:cid/product/:pid", async(req, res) => {
    try {
        const { cid, pid } = req.params

        const updatedCart = await Cart.findByIdAndUpdate(cid, { $pull: { Products: { product: pid } }}, { new: true, runValidators: true })

        if(!updatedCart) return res.status(404).json({ status: "error", message: "Carrito no encontrado" })

        res.status(200).json({ status: "success", payload: updatedCart })
    } catch (error) {
       res.status(500).json({ status: "error", message: "error al eliminar producto al carrito " + error})
    }
})

cartRouter.delete("/:cid", async(req, res) => {
    try {
        const { cid } = req.params

        const updatedCart = await Cart.findByIdAndUpdate(cid, { Products: [] }, { new: true, runValidators: true })

        if(!updatedCart) return res.status(404).json({ status: "error", message: "Carrito no encontrado" })

        res.status(200).json({ status: "success", payload: updatedCart })
    } catch (error) {
       res.status(500).json({ status: "error", message: "error al eliminar todos los productos del carrito " + error})
    }
})



export default cartRouter