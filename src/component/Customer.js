import React, { useState } from "react";
import axios from "axios";

function Customer() {
  const initialState = {
    customernumber: "", firstname: "", lastname: "", telephone: "", address: ""
  };

  const [customer, setCustomer] = useState(initialState);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/customers", customer);
      alert("Customer saved!");
      setCustomer(initialState);
    } catch (err) {
      alert("Failed to save customer");
    }
  };

  return (
    <div className="p-8 max-w-lg mx-auto bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-6">Register Customer</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          type="number" 
          placeholder="Customer Number" 
          className="w-full p-3 border rounded" 
          value={customer.customernumber}
          onChange={(e) => setCustomer({...customer, customernumber: e.target.value})} 
          required 
        />
        <input 
          type="text" 
          placeholder="First Name" 
          className="w-full p-3 border rounded" 
          value={customer.firstname}
          onChange={(e) => setCustomer({...customer, firstname: e.target.value})} 
          required 
        />
        <input 
          type="text" 
          placeholder="Last Name" 
          className="w-full p-3 border rounded" 
          value={customer.lastname}
          onChange={(e) => setCustomer({...customer, lastname: e.target.value})} 
          required 
        />
        <input 
          type="text" 
          placeholder="Telephone" 
          className="w-full p-3 border rounded" 
          value={customer.telephone}
          onChange={(e) => setCustomer({...customer, telephone: e.target.value})} 
          required 
        />
        <input 
          type="text" 
          placeholder="Address" 
          className="w-full p-3 border rounded" 
          value={customer.address}
          onChange={(e) => setCustomer({...customer, address: e.target.value})} 
          required 
        />
        <button type="submit" className="w-full bg-green-600 text-white p-3 rounded font-bold hover:bg-green-700">
          Save Customer
        </button>
      </form>
    </div>
  );
}
export default Customer;