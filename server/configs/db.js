import mongoose from "mongoose"

export const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => console.log("connected successfully"))
        await mongoose.connect(`${process.env.MONGODB_URI}/blogPost`)

    } catch (error) {
        console.log(error.message);
    }

}
export default connectDB;