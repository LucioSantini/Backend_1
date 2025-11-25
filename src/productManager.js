import fs from "fs/promises"
import crypto from "crypto"

class ProductManager{
    constructor(pathfile){
        this.pathfile = pathfile
    }

    generateNewId(){
        return crypto.randomUUID()
    }

    async addProduct(newProduct){
        try {
            const fileData = await fs.readFile(this.pathfile, "utf-8")
            const products = JSON.parse(fileData)

            const newId = this.generateNewId()
            const product = { id: newId, ...newProduct}
            products.push(product)

            await fs.writeFile(this.pathfile, JSON.stringify(products, null, 2), "utf-8")
            return products;
        } catch (error) {
            throw new Error("Error al añadir producto: " + error.message)
        }
    }

    async getProduct(){
        try {
            const fileData = await fs.readFile(this.pathfile, "utf-8")
            const products = JSON.parse(fileData)

            return products;
        } catch (error) {
            throw new Error("Error al traer productos: " + error.message)
        }
    }

    async getProductById(pid){
        try {
            const fileData = await fs.readFile(this.pathfile, "utf-8")
            const products = JSON.parse(fileData)
            
            const product = products.find((product)=> product.id === pid)

            if (!product) {
            throw new Error("Producto no encontrado")
            }

            return product;
        } catch (error) {
            throw new Error("Error al traer un producto: " + error.message)
        }
    }
    
    async setProductById(pid, updates){
        try {
            const products = await this.getProduct()

            const indexProduct = products.findIndex((product)=> product.id === pid)
            if(indexProduct === -1) throw new Error("Producto no encontrado")


            if ("id" in updates) {
                delete updates.id
            }
            
            products[indexProduct] = { ...products[indexProduct], ...updates }

            await fs.writeFile(this.pathfile, JSON.stringify(products, null, 2), "utf-8")
            return products
        } catch (error) {
            throw new Error("Error al actualizar un producto: " + error.message)
        }
    }

    async deleteProductById(pid){
        try {
            const products = await this.getProduct()

            const filteredProducts = products.filter((product)=> product.id !== pid)

            await fs.writeFile(this.pathfile, JSON.stringify(filteredProducts, null, 2), "utf-8")
            return filteredProducts
        } catch (error) {
            throw new Error("Error al borrar un producto: " + error.message)
        }
    }

}


export default ProductManager