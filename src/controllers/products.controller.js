import Product from "../model/product.model.js";

export const getALLProducts = async (req, res)=> {
    try {
        //const products = await productManager.getProduct()
        const { limit = 10, page = 1 } = req.query

        const productsData = await Product.paginate( {}, { limit, page, lean: true} )
        const products = productsData.docs
        delete productsData.docs

        res.status(200).json({ status: "success", payload: products, ...productsData})
 
    } catch (error) {
        res.status(500).json({ status: "error", message: "Error al recuperar los productos"})
    }
}

export const addProduct = async(req, res)=>{
    try {

        const newProduct = await Product.create(req.body)

        res.status(201).json({ status: "success", payload: newProduct })

    } catch (error) {
        res.status(500).json({ status: "error", message: "error al agregar producto " + error})
    }
}

export const setProductById = async(req, res)=>{
    try {
        const pid = req.params.pid
        const updates = req.body

        const updatedProducts = await Product.findByIdAndUpdate(pid, updates, { new: true, runValidators: true })

        if(!updatedProducts) return res.status(404).json({ status: "error", message: "Producto no encontrado" })

        res.status(200).json({ status: "success", payload: updatedProducts })
    } catch (error) {
        res.status(500).json({mensaje: error.message})
    }
}

export const deleteProductById = async(req, res)=>{
    try {
        const pid = req.params.pid

        // await productManager.deleteProductById(pid)

        // const io = req.app.get("io")
        // const products = await productManager.getProduct()

        // io.emit("broadcast new product", products)

        // res.redirect("/realtimeproducts")

        const deleteProduct = await Product.findByIdAndDelete(pid)

        if(!deleteProduct) return res.status(404).json({ status: "error", message: "Producto no encontrado" })
        
        res.status(200).json({ status: "success", payload: deleteProduct })
        
    } catch (error) {
        res.status(500).json({mensaje: error.message})
    }
}

export const getProductById = async (req, res)=> {
    try {
        const pid = req.params.pid

        const product = await Product.findById(pid).lean()

        if(!product) return res.status(404).json({ status: "error", message: "Producto no encontrado" })

         res.status(200).json({ status: "success", payload: product })
 
    } catch (error) {
        res.status(500).json({mensaje: error.message})
    }
}