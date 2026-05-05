import { useEffect, useState } from "react";
import linkConnect from "../service/EmployeeService";
import { useNavigate, useParams } from "react-router-dom";

function NewEmp() {

    let {id} = useParams()
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: ""
  });

  const nav = useNavigate()
  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    if(!id){
    linkConnect.post("",formData).then(res=>{
        console.log(res.data);
        nav("/")
        
    })
  }else{
    linkConnect.put(`/${id}`,formData).then((res)=>{
        console.log(formData)
        nav("/")
    })
  }
  }

  useEffect(()=>{
     linkConnect.get(`/${id}`).then((temp)=>setFormData(temp.data))
    
  },[])

  return (
    <div className="container mt-4">
      <div className="card p-4 shadow-sm">
        {(

        !id
         &&<h2 className="mb-3 bg-primary text-center">  Employee Form</h2>
         
        )}
        {(

        id
         &&<h2 className="mb-3 bg-primary text-center"> Update Employee Form</h2>
         
        )}

        <form onSubmit={handleSubmit}>
          
          {/* First Name */}
          <div className="mb-3">
            <label className="form-label">First Name</label>
            <input
              type="text"
              name="firstName"
              className="form-control"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Enter first name"
              required
            />
          </div>

          {/* Last Name */}
          <div className="mb-3">
            <label className="form-label">Last Name</label>
            <input
              type="text"
              name="lastName"
              className="form-control"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Enter last name"
              required
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary ">
            Submit
          </button>

        </form>
      </div>
    </div>
  );
}

export default NewEmp;