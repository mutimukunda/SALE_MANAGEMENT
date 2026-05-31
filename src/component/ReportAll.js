import React, { useState, useEffect } from "react";
import axios from "axios";

function Report() {
  const [activeTab, setActiveTab] = useState("sales");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async (type) => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/reports/${type}`);
      setData(res.data);
    } catch (err) {
      console.error("Error fetching data:", err);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(activeTab); }, [activeTab]);

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Management Reports</h1>
          <p className="text-gray-500 mt-1">Viewing all records for: <span className="font-semibold text-blue-600 capitalize">{activeTab}</span></p>
        </div>
        <button 
          onClick={() => window.print()} 
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-medium transition shadow-sm"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
          Print Report
        </button>
      </div>

      {/* Modern Tabs */}
      <div className="flex gap-1 mb-8 bg-white p-1 rounded-xl shadow-sm border border-gray-200 w-fit">
        {["products", "customers","sales"].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-8 py-2.5 rounded-lg capitalize font-bold transition ${
              activeTab === tab 
                ? "bg-indigo-600 text-white shadow-md" 
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-gray-400 font-medium">Loading report data...</div>
        ) : data.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {Object.keys(data[0]).map((key) => (
                    <th key={key} className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                      {key.replace(/_/g, ' ')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {data.map((row, i) => (
                  <tr key={i} className="hover:bg-indigo-50/50 transition">
                    {Object.values(row).map((val, j) => (
                      <td key={j} className="px-6 py-4 text-sm text-gray-700">
                        {typeof val === 'number' && Object.keys(row)[j].includes('amount') ? `RWF ${val.toLocaleString()}` : val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-20 text-center text-gray-500 italic">No records found.</div>
        )}
      </div>

      {/* Summary Footer */}
      {activeTab === "sales" && data.length > 0 && (
        <div className="mt-6 bg-indigo-900 rounded-2xl p-6 text-white flex justify-between items-center shadow-xl">
          <h3 className="text-lg font-medium opacity-90">Total Revenue Generated</h3>
          <p className="text-4xl font-black">RWF {data.reduce((acc, curr) => acc + (curr.totalamountpaid || 0), 0).toLocaleString()}</p>
        </div>
      )}
    </div>
  );
}
export default Report;