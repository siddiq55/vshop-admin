import React, { useEffect, useState } from "react";
import './ProductsList.css'


const ProductsList = () => {


const [allproducts, setAllProducts] = useState([]);
const getInfo = async () =>{
  await fetch('https://vshop-backend-g1e4-qnp2u77tm.vercel.app/allproducts')
 .then((res)=>res.json())
 .then((data)=>{setAllProducts(data)});
}
useEffect(()=>{
  getInfo();
},[])

const remove_Product = async (id) =>{
  await fetch('https://vshop-backend-g1e4-qnp2u77tm.vercel.app/removeproduct',
    {
      method: "DELETE",
      headers: {
        Accept: 'application/json',
        'Content-Type':  'application/json'
      },
      body:JSON.stringify({id:id})
    }
  )
  await getInfo();
}







    return (
            <div className="list-container">
      <h2 className="list-title">All Products</h2>

      <table className="product-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Title</th>
            <th>New Price ($)</th>
            <th>Old Price ($)</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {allproducts.map((product,index) => (
            <tr key={index}>
              <td>
               <img className="product-img" src={product.imageUrl} alt="" />
              </td>
              <td>{product.name}</td>
              <td>${product.new_price}</td>
              <td>${product.old_price}</td>
              <td>{product.category}</td>
              <td>
               
                <button className="btn-delete" onClick={()=>{remove_Product(product.id)}}>
                  Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>


    )
}

export default ProductsList;