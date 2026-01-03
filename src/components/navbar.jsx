 import React from "react";
 import "./navbar.css";
const Navbar = () => {
 return (
 <nav className="navbar">
 <div className="nav-left">VShop</div>
 <div className="nav-right">
 <button className="nav-btn">Dashboard</button>
 <button className="nav-btn">Logout</button>
 </div>
 </nav>
 );
 }
 export default Navbar;