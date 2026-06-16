const mongoose = require("mongoose");

//connecting with database 
const connectDB = async()=>{
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database Connected")
}
module.exports=connectDB;