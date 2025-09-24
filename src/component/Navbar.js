import React from 'react';
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const handleLogout = () => {
        localStorage.removeItem("Token");
        navigate("/login");
    }
    return (
        <nav className="navbar navbar-expand-md bg-dark" data-bs-theme="dark">
            <div className="container-fluid">
                <Link className={ `navbar-brand ${location.pathname === "/" ? "active" : ""}` } to="/">INoteBook</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item">
                            <Link className={ `nav-link ${location.pathname === '/' ? 'active' : ''}` } aria-current="page" to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className={ `nav-link ${location.pathname === '/about' ? 'active' : ''}` } to="/about">About</Link>
                        </li>
                    </ul>
                    { !localStorage.getItem("Token") ? <form className="d-flex">
                        <Link className="btn btn-primary mx-1 btn-sm" to="/login">Login</Link>
                        <Link className="btn btn-primary mx-1 btn-sm" to="/signup">Signup</Link>
                    </form> : <Link onClick={ handleLogout } className="btn btn-primary btn-sm">Logout</Link> }
                </div>
            </div>
        </nav >
    )
}

export default Navbar
