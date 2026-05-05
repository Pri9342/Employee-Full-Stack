
import { useEffect, useState } from "react";
import linkConnect from "../service/EmployeeService";
import { Link, useNavigate } from "react-router-dom";

function ListAllEmployee(){
    
    let [emp,setEmp] = useState([])
    useEffect(()=>{
        getAllDetails()
    },[])

    function getAllDetails(){
linkConnect.get("/all").then((res)=>setEmp(res.data))
        .catch(err=>console.log(err)
        )
    }

    const rou = useNavigate()

    function updateEmp(id){
        rou(`/update/${id}`)
    }

    function deleteEmp(id){
        linkConnect.delete(`/${id}`).then((res)=>getAllDetails())
    }

    return (
    
    <div className="container mt-5">

        <table className="table table-striped table-hover table-bordered" >
            <thead>
                <tr>
                    <th>Id</th>
                    <th>FirstName</th>
                    <th>LastName</th>
                    <th>Email</th>
                    <th>Update</th>
                </tr>
            </thead>

            <tbody >
                {
                    emp.map(e=>
                        <tr key = {e.id}>
                            <td  >{e.id}</td>
                            <td >{e.firstName}</td>
                            <td >{e.lastName}</td>
                            <td >{e.email}</td>
                            <td>
                                <button className="btn btn-primary" onClick={()=>updateEmp(e.id)}>Update</button>
                                <button className="btn btn-danger ms-2" onClick={()=>deleteEmp(e.id)}>Delete</button>
                            </td>
                        </tr>
                    )
                }
            </tbody>
        </table>
        
        <Link className="btn btn-primary " to="/add" >Add User</Link>
    </div>)
}
export default ListAllEmployee;