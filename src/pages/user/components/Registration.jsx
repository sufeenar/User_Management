import { useState } from "react";

export default function Registration() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
  });

  const [errors, setErrors] = useState({});
  const [users, setUsers] = useState([]);

  const validate = () => {
    const err = {};
    if (form.name.length < 2) err.name = "Name must be at least 2 characters";
    if (!form.email.includes("@")) err.email = "Please enter a valid email address";
    if (form.mobile.length < 10) err.mobile = "Mobile number must be at least 10 digits";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setUsers((prevUsers) => [...prevUsers, { ...form, id: Date.now() }]);
    setForm({ name: "", email: "", mobile: "" });
  };

  return (
    <div className="max-w-md mx-auto p-6 space-y-6">
      {/* Registration Form */}
      <div className="bg-white rounded-xl shadow-sm p-6 w-full">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Add New User</h2>
          <p className="text-sm text-gray-500">Enter user details to create a new account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              placeholder="Enter full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 ${
                errors.name ? "border-red-400 focus:ring-red-200" : "border-gray-300 focus:ring-indigo-200"
              }`}
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              placeholder="Enter email address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 ${
                errors.email ? "border-red-400 focus:ring-red-200" : "border-gray-300 focus:ring-indigo-200"
              }`}
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>

          {/* Mobile */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
            <input
              type="text"
              placeholder="Enter mobile number"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 ${
                errors.mobile ? "border-red-400 focus:ring-red-200" : "border-gray-300 focus:ring-indigo-200"
              }`}
            />
            {errors.mobile && <p className="text-xs text-red-500 mt-1">{errors.mobile}</p>}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium py-2.5 rounded-lg transition"
          >
            Save
          </button>
        </form>
      </div>

      {/* User List */}
      <div className="bg-white rounded-xl shadow-sm p-6 w-full overflow-x-auto">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">User List</h2>
        {users.length === 0 ? (
          <p className="text-gray-500">No users added</p>
        ) : (
          <table className="w-full border-collapse border border-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-4 py-2 text-left">Name</th>
                <th className="border px-4 py-2 text-left">Email</th>
                <th className="border px-4 py-2 text-left">Mobile</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="border px-4 py-2">{user.name}</td>
                  <td className="border px-4 py-2">{user.email}</td>
                  <td className="border px-4 py-2">{user.mobile}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
