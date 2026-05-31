import React, { useState } from "react";
import Customer from "./Customer";
import Sale from "./Sale";
import Product from "./Product";
import ReportAll from "./ReportAll";
import Logout from "./Logout";

function Dashboard({ showpage }) {
  const [activeTab, setActiveTab] = useState("Home");

  const menuItems = [
    { name: "Product", label: "Products" },
    { name: "Sale", label: "Sales" },
    { name: "Customer", label: "Customers" },
    { name: "ReportAll", label: "Reports" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="text-2xl font-black text-indigo-700 tracking-tight">SalesPro</div>

            {/* Links */}
            <div className="flex gap-2">
              {menuItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => setActiveTab(item.name)}
                  className={`px-6 py-2.5 rounded-full font-semibold transition-all ${
                    activeTab === item.name 
                      ? "bg-indigo-600 text-white shadow-lg" 
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Logout Section */}
            <div className="border-l pl-6">
              <Logout showpage={showpage} />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        {activeTab === "Home" && (
          <div className="bg-indigo-900 rounded-3xl p-12 text-white shadow-2xl">
            <h1 className="text-5xl font-extrabold mb-4">Welcome back, Admin</h1>
            <p className="text-indigo-200 text-lg">Select a category from the menu above to manage your business operations.</p>
          </div>
        )}

        {activeTab !== "Home" && (
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            {activeTab === "Product" && <Product />}
            {activeTab === "Sale" && <Sale />}
            {activeTab === "Customer" && <Customer />}
            {activeTab === "ReportAll" && <ReportAll />}
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;