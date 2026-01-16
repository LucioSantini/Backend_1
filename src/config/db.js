import mongoose from "mongoose"

const connectMongoDB = async() => {
    try {
        await mongoose.connect(process.env.URL_MONGODB)
        console.log("conectado con MongoDB!")
    } catch (error) {
        console.error("error al conectar con MongoDB")
        process.exit(1)
    }
}

export default connectMongoDB