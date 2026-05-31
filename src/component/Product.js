import React, { useState } from "react";
import axios from "axios";

function Product() {
  const initialState = {
    productcode: "", productname: "", quantitysold: "", unitprice: ""
  };

  const [product, setProduct] = useState(initialState);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/products", product);
      alert("Product saved!");
      setProduct(initialState);
    } catch (err) {
      alert("Failed to save product");
    }
  };

  return (
    <div className="p-8 max-w-lg mx-auto bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-6">Add New Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          type="number" 
          placeholder="Product Code" 
          className="w-full p-3 border rounded" 
          value={product.productcode} 
          onChange={(e) => setProduct({...product, productcode: e.target.value})} 
          required 
        />
        <input 
          type="text" 
          placeholder="Product Name" 
          className="w-full p-3 border rounded" 
          value={product.productname} 
          onChange={(e) => setProduct({...product, productname: e.target.value})} 
          required 
        />
        <input 
          type="number" 
          placeholder="Quantity Sold" 
          className="w-full p-3 border rounded" 
          value={product.quantitysold} 
          onChange={(e) => setProduct({...product, quantitysold: e.target.value})} 
          required 
        />
        <input 
          type="number" 
          step="0.01" 
          placeholder="Unit Price" 
          className="w-full p-3 border rounded" 
          value={product.unitprice} 
          onChange={(e) => setProduct({...product, unitprice: e.target.value})} 
          required 
        />
        <button type="submit" className="w-full bg-indigo-600 text-white p-3 rounded font-bold hover:bg-indigo-700">
          Save Product
        </button>
      </form>
    </div>
  );
}

export default Product;