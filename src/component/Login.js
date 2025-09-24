import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";

const Login = (props) => {
    const navigate = useNavigate(); // ✅ camelCase
    const [credentials, setCredentials] = useState({ email: "", password: "" });

    const handleSubmit = async (e) => {
        const { email, password } = credentials;
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:5000/api/auth/login", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const json = await response.json();

            if (json.success) {
                localStorage.setItem('Token', json.authToken);
                props.showAlert("logged in successfully", "success")
                navigate("/");
            } else {
                props.showAlert("Invalid details", "danger")
            }
        } catch (error) {
            props.showAlert("Something went wrong. Please try again latter", "danger", error)
        }
    };

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    return (
        <div className="container">
            <div className='row d-flex justify-content-center'>
                <div className='col-md-8'>
                    <h1 className="mb-3">Login to continue to INoteBook</h1>
                    <form className="row g-3" onSubmit={ handleSubmit }>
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
                        <div className="col-12">
                            <button type="submit" className="btn btn-primary">Login</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
