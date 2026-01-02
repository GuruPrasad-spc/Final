import React, { useState } from "react";
import "./Users.css";

function Users() {

  // Dummy users (later from backend)
  const [users, setUsers] = useState([
    { username: "admin", role: "Admin", status: "Active" },
    { username: "owner1", role: "Owner", status: "Active" },
    { username: "user1", role: "User", status: "Active" },
    { username: "user2", role: "User", status: "Disabled" }
  ]);

  const [newUser, setNewUser] = useState({
    username: "",
    role: "User"
  });

  const createUser = (e) => {
    e.preventDefault();
    if (!newUser.username) return;

    setUsers([...users, { ...newUser, status: "Active" }]);
    setNewUser({ username: "", role: "User" });
  };

  return (
    <div className="users-page">

      <h2>User Management</h2>

      {/* Create User */}
      <div className="create-user">
        <h4>Create New User</h4>

        <form onSubmit={createUser}>
          <input
            type="text"
            placeholder="Username"
            value={newUser.username}
            onChange={(e) =>
              setNewUser({ ...newUser, username: e.target.value })
            }
          />

          <select
            value={newUser.role}
            onChange={(e) =>
              setNewUser({ ...newUser, role: e.target.value })
            }
          >
            <option>Admin</option>
            
            <option>User</option>
          </select>

          <button type="submit">Create</button>
        </form>
      </div>

      {/* User List */}
      <table className="users-table">
        <thead>
          <tr>
            <th>Username</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr key={index}>
              <td>{user.username}</td>
              <td>{user.role}</td>
              <td>
                <span className={user.status === "Active" ? "active" : "disabled"}>
                  {user.status}
                </span>
              </td>
              <td>
                <button className="toggle-btn">
                  {user.status === "Active" ? "Disable" : "Enable"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Users;
