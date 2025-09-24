import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";


const Signup = (props) => {
  const navigate = useNavigate(); // ✅ camelCase
  const [credentials, setCredentials] = useState({ name: "", email: "", password: "", cpassword: "" });

  const { name, email, password } = credentials;
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/createuser", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, password })
      });

      const json = await response.json();

      if (json.success) {
        localStorage.setItem('Token', json.authToken);
        navigate("/");
        props.showAlert("Account created successfully", "success")
      } else {
        props.showAlert("Invalid details", "danger")
      }
    } catch (error) {
      props.showAlert("Something went wrong. Please try gain latter.", "danger", "Sing up failed :", error)
    }
  };

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };
  return (
    <div className="container">
      <div className='row d-flex justify-content-center'>
        <div className='col-md-8'>
          <h1 className="mb-3">Create an account to use INoteBook</h1>
          <form className="row g-3" onSubmit={ handleSubmit }>
            <div className="col-md-12">
              <label htmlFor="name" className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={ credentials.name }
                onChange={ handleChange }
                id="name"
              />
            </div>
            <div className="col-md-12">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={ credentials.email }
                onChange={ handleChange }
                id="email"
              />
            </div>
            <div className="col-md-12">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                value={ credentials.password }
                onChange={ handleChange }
                id="password"
              />
            </div>
            <div className="col-md-12">
              <label htmlFor="cpassword" className="form-label">Confirm password</label>
              <input
                type="password"
                name="cpassword"
                className="form-control"
                value={ credentials.cpassword }
                onChange={ handleChange }
                id="cpassword"
              />
            </div>
            <div className="col-12">
              <button type="submit" className="btn btn-primary">Sign Up</button>
            </div>
          </form>
        </div>
      </div>
    </div >
  )
}

export default Signup
