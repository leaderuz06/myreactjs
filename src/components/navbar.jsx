import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="d-flex flex-wrap justify-content-center py-3 mb-4 border-bottom container">     
      <Link to={"/"} className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-body-emphasis text-decoration-none">
        <span className="fs-4">Simple header</span>
      </Link>
        
      <ul className="nav nav-pills">
     
    
        <li className="nav-item">
        <Link className="nav-link" to={'/login'}>
            Login
        </Link>
        </li>

        <li className="nav-item">
        <Link className="nav-link" to={'/register'}>
            Register
        </Link>
        </li>
      </ul>
    </header>
  );
}

export default Navbar;
