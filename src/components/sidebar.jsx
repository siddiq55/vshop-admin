import React from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import { CiViewList } from "react-icons/ci";
 import "./sidebar.css";
 import { Link } from "react-router-dom";
 const Sidebar = () => {
 return (
<div className="sidebar">
 <h3 className="sidebar-title">Admin Panel</h3>

 <Link to="/addproduct" className="sidebar-btn">
 <IoIosAddCircleOutline className="addicon" />
Add Product
 </Link>
 <Link to="/productslist" className="sidebar-btn">
 <CiViewList className="listicon" />
 Products List
</Link>
 </div>
 );
 }
 export default Sidebar;
