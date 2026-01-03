import React from "react";
import './Admin.css'
import Sidebar from "../../components/sidebar";
import AddProduct from "../../components/AddProduct";
import {Routes, Route} from 'react-router-dom';
import ProductsList from "../../components/ProductsList";


const Admin = () => {

return (
    <div className="admin">
<Sidebar/>
<Routes>
    <Route path="addproduct" element={<AddProduct/>} />
    <Route path="productslist" element={<ProductsList/> } />
</Routes>

 </div>
)

}

export default Admin;