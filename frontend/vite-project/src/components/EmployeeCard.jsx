import React from 'react'
import { User,Trash2,Pencil  } from 'lucide-react';
import "./employeeCard.css"


const EmployeeCard = ({employee,onEdit,onDelete}) => {
  return (
    <div className='employee-Div'>
    <div className='employeeCard' >
      <div className='imgContainer'>
        <User size={30} color='#fff'/>
      </div>
      <div className='info'>
      <h3 style={{fontSize:"20px"}}>{employee.name}</h3>
      <p style={{color:'#4c5158'}}>Role: {employee.role}</p>
      <p style={{color:'#4c5158'}}>Department: {employee.department}</p>
      </div>
       
       <div className='btns'>
      <button className='update-btn' onClick={() => onEdit(employee)}><Pencil color='black' size={20} /></button>
      <button className='delete-btn' onClick={() => onDelete(employee._id)}><Trash2 color='red' size={20}/></button>
      </div>
    </div>
    </div>
  );
};

export default EmployeeCard