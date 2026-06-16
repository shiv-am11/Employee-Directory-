const mongoose =require("mongoose");
//schema of employees collection
const EmployeeSchema =new mongoose.Schema({
    name:{
        type: String,
        required:true,
    },
    role:{
        type:String,
        required:true,
    },
    department:{
        type:String,
        required:true,
    }
});
const Employee = mongoose.model("Employee", EmployeeSchema);
module.exports=Employee;