// D:\my-app\src\pages/user/components/Dashboard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleAddUser = () => {
    navigate("/register"); // Navigate to Registration page
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Add User Card */}
        <div
          onClick={handleAddUser}
          className="bg-white p-6 rounded-xl shadow cursor-pointer hover:shadow-lg transition"
        >
          <h3 className="text-lg font-semibold mb-2">Add User</h3>
          <p className="text-gray-500 text-sm">Click to add a new user</p>
        </div>

        {/* You can add more cards here, like User List, Reports, etc. */}
      </main>
    </div>
  );
};

export default Dashboard;
