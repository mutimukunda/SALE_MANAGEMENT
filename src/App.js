import { useState } from "react";
import Login_form from "./Login_form";
import Create_account from "./Create_account";
import Dashboard from "./component/Dashboard";

function App() {
  const [page, showpage] = useState("Login_form");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      {page !== "Dashboard" && (
        <nav className="bg-white border-b border-gray-200 p-4 shadow-sm">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <h1 className="font-bold text-xl text-indigo-700">SalesPro</h1>
            <div className="flex gap-4">
              <button 
                onClick={() => showpage("Login_form")}
                className={`px-5 py-2 rounded-lg font-medium transition ${
                  page === "Login_form" ? "bg-indigo-600 text-white" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                Login
              </button>
              <button 
                onClick={() => showpage("Create_account")}
                className={`px-5 py-2 rounded-lg font-medium transition ${
                  page === "Create_account" ? "bg-indigo-600 text-white" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                Create Account
              </button>
            </div>
          </div>
        </nav>
      )}

      {/* Pages Display Area */}
      <main>
        {page === "Login_form" && <Login_form showpage={showpage} />}
        {page === "Create_account" && <Create_account showpage={showpage} />}
        {page === "Dashboard" && <Dashboard showpage={showpage} />}
      </main>
    </div>
  );
}

export default App;