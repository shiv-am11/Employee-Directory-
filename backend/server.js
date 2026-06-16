const express = require("express");
const cors = require("cors")
require("dotenv").config();
const connectDB = require("./config/db")
const employeeRoutes= require("./routes/employeeRoutes")

const app= express();
app.use(express.json());
app.use(cors());
app.use("/api/employees" ,employeeRoutes);
connectDB();


app.get("/",(req,res)=>{
    res.send("Server is running...");
})
const PORT=5000;
app.listen(PORT,()=>{
    console.log(`Server is running on PORT ${PORT}`)
})