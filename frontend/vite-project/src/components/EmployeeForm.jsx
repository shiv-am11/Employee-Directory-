import React, { useEffect, useState } from 'react';
import "./employeeForm.css"

const EmployeeForm = ({onSubmit,selectedEmployee,setSelectedEmployee}) => {
    const [formData, setFormData]= useState({
        name:"",
        role:"",
        department:""
    });

    //prefill form when edit an employee
    useEffect(()=>{
        if(selectedEmployee){
            setFormData({
              name:selectedEmployee.name,
              role:selectedEmployee.role,
              department:selectedEmployee.department,
            })
        }else{
          setFormData({
           name: "",
           role: "",
           department: "",
        });
        }
    },[selectedEmployee]);

    const handleChange =(e)=>{
        setFormData({...formData,
          [e.target.name]:e.target.value})
    }

    const handleSubmit =(e)=>{
        e.preventDefault();
        onSubmit(formData)

        setFormData({name:"" ,role:"",department:""})
        setSelectedEmployee(null)
    }
  return (
    <div className='form-div'>
      <div>
      <h1>Add & Update Employee...</h1>
      <p>Add a new teammate to the directory.</p>
      </div>
    <form  onSubmit={handleSubmit}>
      <div className='form-Input'>
      <input
        className='name-input'
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        name="role"
        placeholder="Role"
        value={formData.role}
        onChange={handleChange}
      />

      <input
        name="department"
        placeholder="Department"
        value={formData.department}
        onChange={handleChange}
      />
      </div>

      <button className='add-emp' type="submit">
        {selectedEmployee ? "Update" : "Add employee"}
      </button>
    </form>
    </div>
  );
};

export default EmployeeForm;