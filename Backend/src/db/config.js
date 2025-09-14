const mongoose = require("mongoose");
const connectDb = async()=>{
    try {
        mongoose.connect('mongodb://127.0.0.1:27017/Momo')
        console.log("Database connected successfully")
    } catch (error) {
        console.log(`Error connecting to MongoDB: ${error.message}`);

    }
}
module.exports=connectDb;