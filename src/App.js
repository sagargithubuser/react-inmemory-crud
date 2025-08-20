import React, { useEffect, useState } from "react";

export default function App() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", email: "" });
  const [editIndex, setEditIndex] = useState(null);

  // Fetch records from test API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data.slice(0, 5))); // fetch first 5 users
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setNewUser({ ...newUser, [e.target.name]: e.target.value });
  };

  // Create or Update user
  const handleSubmit = () => {
    if (!newUser.name || !newUser.email) return;

    if (editIndex !== null) {
      // Update existing
      const updatedUsers = [...users];
      updatedUsers[editIndex] = { ...updatedUsers[editIndex], ...newUser };
      setUsers(updatedUsers);
      setEditIndex(null);
    } else {
      // Create new
      setUsers([...users, { id: Date.now(), ...newUser }]);
    }

    setNewUser({ name: "", email: "" });
  };

  // Edit user
  const handleEdit = (index) => {
    setNewUser(users[index]);
    setEditIndex(index);
  };

  // Delete user
  const handleDelete = (index) => {
    const updatedUsers = users.filter((_, i) => i !== index);
    setUsers(updatedUsers);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto", textAlign: "center" }}>
      <h2>React CRUD with API (In-Memory)</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={newUser.name}
          onChange={handleChange}
          style={{ marginRight: "10px" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={newUser.email}
          onChange={handleChange}
        />
        <button onClick={handleSubmit} style={{ marginLeft: "10px" }}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <table border="1" cellPadding="8" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="3">No records found</td>
            </tr>
          ) : (
            users.map((user, index) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <button onClick={() => handleEdit(index)}>✏️ Edit</button>
                  <button
                    onClick={() => handleDelete(index)}
                    style={{ marginLeft: "10px", color: "red" }}
                  >
                  Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
