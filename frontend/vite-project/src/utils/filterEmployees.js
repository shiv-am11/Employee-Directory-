
//filter the employees by name and department
const filterEmployees = (employee,search)=>{
     return employee.filter((emp)=>
    emp.name.toLowerCase().includes(search.toLowerCase())||
    emp.department.toLowerCase().includes(search.toLowerCase()))
}
export default filterEmployees;
