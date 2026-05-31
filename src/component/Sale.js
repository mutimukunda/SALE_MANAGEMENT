import React, { useState, useEffect } from "react";
import axios from "axios";

function Sale() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ 
    productcode: "", 
    productname: "", 
    quantitysold: "", 
    unitprice: "" 
  });

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching:", err);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  // CREATE or UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const exists = products.find(p => p.productcode == form.productcode);
      if (exists) {
        await axios.put(`http://localhost:5000/api/products/${form.productcode}`, form);
        alert("Product updated!");
      } else {
        await axios.post("http://localhost:5000/api/products", form);
        alert("Product added!");
      }
      setForm({ productcode: "", productname: "", quantitysold: "", unitprice: "" });
      fetchProducts();
    } catch (err) {
      alert("Operation failed");
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${id}`);
        fetchProducts();
      } catch (err) {
        alert("Delete failed");
      }
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Manage Products</h2>
      
      {/* Input Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 mb-8 bg-gray-50 p-4 rounded">
        <input placeholder="Product Code" value={form.productcode} onChange={e => setForm({...form, productcode: e.target.value})} className="border p-2" required />
        <input placeholder="Product Name" value={form.productname} onChange={e => setForm({...form, productname: e.target.value})} className="border p-2" required />
        <input type="number" placeholder="Quantity" value={form.quantitysold} onChange={e => setForm({...form, quantitysold: e.target.value})} className="border p-2" required />
        <input type="number" step="0.01" placeholder="Unit Price" value={form.unitprice} onChange={e => setForm({...form, unitprice: e.target.value})} className="border p-2" required />
        <button type="submit" className="col-span-2 bg-green-600 text-white p-2 rounded hover:bg-green-700">Save Product</button>
      </form>

      {/* Data Table */}
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Code</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Qty</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.productcode}>
              <td className="border p-2">{p.productcode}</td>
              <td className="border p-2">{p.productname}</td>
              <td className="border p-2">{p.quantitysold}</td>
              <td className="border p-2">{p.unitprice}</td>
              <td className="border p-2 text-center">
                <button onClick={() => setForm(p)} className="text-blue-600 font-bold mr-4">Edit</button>
                <button onClick={() => handleDelete(p.productcode)} className="text-red-600 font-bold">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Sale;