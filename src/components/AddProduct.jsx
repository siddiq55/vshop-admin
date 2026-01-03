import React, { useState } from "react";
import "./AddProduct.css";

function AddProduct() {
  const [name, setName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [oldPrice, setOldPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Step 1: Upload image to Cloudinary
      const imgForm = new FormData();
      imgForm.append("image", image);
      
      const uploadRes = await fetch("https://vshop-backend-g1e4-qnp2u77tm.vercel.app/upload", {
        method: "POST",
        body: imgForm,
      });
      
      const uploadData = await uploadRes.json();
      
      if (!uploadData.success) {
        alert("❌ Image upload failed!");
        setLoading(false);
        return;
      }

      const imageUrl = uploadData.imageUrl;

      // Step 2: Add product to database
      const productData = {
        name,
        new_price: newPrice,
        old_price: oldPrice,
        category,
        imageUrl  // ✅ Matches backend field name
      };

      const addRes = await fetch("https://vshop-backend-g1e4-qnp2u77tm.vercel.app/addproduct", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(productData),
      });

      const result = await addRes.json();

      // Check if response has an id or _id (successful creation)
      if (result.id || result._id) {
        alert(`✅ Product Added Successfully!\n${name}`);
        
        // Clear form
        setName("");
        setNewPrice("");
        setOldPrice("");
        setCategory("");
        setImage(null);
        
        // Reset file input
        document.querySelector('input[type="file"]').value = "";
      } else {
        alert("❌ Failed to add product: " + (result.message || "Unknown error"));
      }

    } catch (error) {
      console.error("Error:", error);
      alert("❌ Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-container">
      <h2 className="add-title">Add New Product</h2>

      <form className="add-form" onSubmit={handleSubmit}>
        <label>Title</label>
        <input
          type="text"
          name="title"
          placeholder="Enter product title"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Price ($)</label>
        <input
          type="number"
          name="new_price"
          placeholder="Enter product price"
          value={newPrice}
          onChange={(e) => setNewPrice(e.target.value)}
          required
        />

        <label>Old Price ($)</label>
        <input
          type="number"
          name="old_price"
          placeholder="Enter old product price"
          value={oldPrice}
          onChange={(e) => setOldPrice(e.target.value)}
          required
        />

        <label>Category</label>
        <select
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="">Select category</option>
          <option value="men">Men</option>
          <option value="women">Women</option>
          <option value="kids">Kids</option>
        </select>

        <label>Upload Image</label>
        <input 
          type="file" 
          name="image" 
          onChange={handleImageChange} 
          accept="image/*"
          required
        />

        <button type="submit" className="add-btn" disabled={loading}>
          {loading ? "Adding Product..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}

export default AddProduct;