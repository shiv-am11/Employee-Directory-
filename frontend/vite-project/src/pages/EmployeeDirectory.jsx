import React, { useEffect, useState } from 'react'
import SearchBar from '../components/SearchBar';
import EmployeeForm from '../components/EmployeeForm';
import EmployeeCard from '../components/EmployeeCard';
import{getEmployees,deleteEmployee,updateEmployee,createEmployee} from "../services/employeeService";
import filterEmployees from "../utils/filterEmployees"
import "./employeeDirectory.css"
const EmployeeDirectory = () => {
    const [employees,setEmployees]=useState([]);
    const [search , setSearch]=useState("");
    const [selectedEmployee,setSelectedEmployee]=useState(null)

    // Load the employees
    useEffect(()=>{
        fetchEmployees()
    },[]);
    const fetchEmployees= async()=>{
        const data = await getEmployees();
        setEmployees(data);
    }
    //handle submit and help in update and create employee
    const handleSubmit = async (employee) => {
    if (selectedEmployee) {
      await updateEmployee(selectedEmployee._id, employee);
    } else {
      await createEmployee(employee);
    }
    fetchEmployees();
  };
  
    const handleDelete= async(id)=>{
       await deleteEmployee(id);
       fetchEmployees();
    }
    const handleEdit = (employee) => {
    setSelectedEmployee(employee);
  };
   // filter the employee by search
  const filteredEmployees = filterEmployees(employees, search);
  return (
    <div>
        <SearchBar search={search} setSearch={setSearch}/>
        <EmployeeForm
        onSubmit={handleSubmit}
        selectedEmployee={selectedEmployee}
        setSelectedEmployee={setSelectedEmployee}/>

        <div className='employeeDiv'>
        {filteredEmployees.map((emp)=>(
            <EmployeeCard
            key={emp._id}
            employee={emp}
            onEdit={handleEdit}
            onDelete={handleDelete}/>

        ))}
        </div>
    </div>
  )
}

export default EmployeeDirectory