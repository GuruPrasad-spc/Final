import { Outlet, useNavigate } from "react-router-dom";
import "./Layout.css";

function Layout() {
  const navigate = useNavigate();

  return (
    <div className="layout">

      <div className="topbar">
        <h2>EdgeVerify</h2>
        <div className="profile">
          <span className="role">Owner</span>
          <span 
  className="username"
  style={{ cursor: "pointer" }}
  onClick={() => navigate("/profile")}
>
  admin
</span>

        </div>
      </div>

      <div className="content">
        <div className="sidebar">
          <ul>
            <li onClick={() => navigate("/")}>Dashboard</li>
            <li onClick={() => navigate("/edit")}>Edit</li>
            <li onClick={() => navigate("/users")}>Users</li>
            <li>Permissions</li>
            <li>Integrity</li>
            <li>Alerts</li>
            <li>Logs</li>
            <li>Status</li>
            <li>Logout</li>
          </ul>
        </div>

        <div className="main-panel">
          <Outlet />
        </div>
      </div>

    </div>
  );
}

export default Layout;
