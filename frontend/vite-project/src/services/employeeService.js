import axios from 'axios';
const BASE_URL= "http://localhost:5000/api/employees"

/**
 * Fetches all employees from backend
 */
export const getEmployees = async()=>{
   const res= await axios.get(BASE_URL)
    return res.data;
};
/**
 * create a new employee from user input
 */
export const createEmployee =async(data)=>{
    const res =await axios.post(BASE_URL,data)
    return res.data
};
/**
 * update the existing employees
 */
export const updateEmployee = async(id,data)=>{
    const res = await axios.put(`${BASE_URL}/${id}`,data)
    return res.data
};
/**
 * delete the employee
 */
export const deleteEmployee =async(id)=>{
    const res = await axios.delete(`${BASE_URL}/${id}`)
    return res.data
}