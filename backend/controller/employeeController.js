const Employee = require("../models/Employee");

//create a new employee
const createEmployee =async(req , res)=>{
    try{
    const employee = await Employee.create(req.body);
    res.status(201).json(employee)
    }catch(err){
        res.status(500).json({message: err.message});
    }
};
//fetch all employees
const getEmployees=async(req , res)=>{
    try{
      const employees = await Employee.find();
      res.status(200).json(employees);
    }catch(err){
        res.status(500).json({message:err.message});
    }
};
//update the employee by Id
const updateEmployee = async(req , res)=>{
    try{
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true,
            }
        );
        if(!employee){
            return res.status(404).json({message:"Employee not found"})
        };
        res.status(200).json(employee)
    }catch(err){
        res.status(500).json({message: err.message});
    }
};
//delete the employee by Id
const deleteEmployee =async(req , res)=>{
    try{
    const delEmployee = await Employee.findByIdAndDelete(
        req.params.id
    );
    if(!delEmployee){
            return res.status(404).json({message:"Employee not Exist"});
        }
    res.status(200).json({message:"Employee Deleted"})
}catch(err){
    res.status(500).json({message:err.message})
}
};
module.exports={createEmployee,getEmployees,updateEmployee,deleteEmployee};
