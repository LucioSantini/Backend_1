import fs from "fs"

class CartManager{
    constructor(pathfile){
        this.pathfile = pathfile
    }

    generateNewId = (carts) => {
        if (carts.length >0){
            return carts[carts.length - 1].id + 1
        }else{
            return 1
        }
    }


    async addCart(){
        try {
            const fileData = await fs.promises.readFile(this.pathfile, 'utf-8')
            const carts = JSON.parse(fileData)

            const id = this.generateNewId(carts)
            carts.push({id, products: []})

            await fs.promises.writeFile(this.pathfile, JSON.stringify(carts, null, 2), "utf-8")
            return carts   
        } catch (error) {
            throw new Error("Error creado carrito " + error.message)
        }
    }

    async addProductInCart(cid, pid, quantity){
        try {
            const fileData = await fs.promises.readFile(this.pathfile, 'utf-8')
            const carts = JSON.parse(fileData)

            carts.forEach(cart => {
                if(cart.id == cid){
                    const existingProduct = cart.products.find(p => p.id == pid)

                    if(existingProduct){
                        existingProduct.quantity += quantity
                    }else{
                        cart.products.push({ id: pid, quantity})
                    }
                }
            });

            await fs.promises.writeFile(this.pathfile, JSON.stringify(carts, null, 2), "utf-8")
            return carts
        } catch (error) {
            throw new Error("Error agregando producto al carrito " + error.message)
        }
    }

    async getProductsInCartById(cid){
        try {
            const fileData = await fs.promises.readFile(this.pathfile, 'utf-8')
            const carts = JSON.parse(fileData)

            const cart = carts.find((cartData)=> cartData.id == cid)

            return cart.products

        } catch (error) {
            throw new Error("Error al buscar los productos del carrito " + error.message)
        }
    }

}

export default CartManager