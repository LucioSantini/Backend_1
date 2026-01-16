import mongoose from "mongoose";
import Product from "./product.model.js";

const cartSchema = new mongoose.Schema(
    {
        Products: {
            type: [
                {
                    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
                    quantity: { type: Number }
                }
            ],
            default: []
        }
    },
    { timestamps: true }
)

const Cart = mongoose.model("Cart", cartSchema)

export default Cart