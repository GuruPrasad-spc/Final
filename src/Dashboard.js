import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleUpload = (e) => {
    e.preventDefault();

    if (!file) {
      setMessage("Please select a file to upload");
      return;
    }

    setMessage(`"${file.name}" uploaded and verified at edge`);
    setFile(null);
  };

  return (
    <div className="dashboard-page">

      {/* Two column layout */}
      <div className="dashboard-grid">

        {/* ===== LEFT : SYSTEM STATUS ===== */}
        <div className="status-section">
          <h3>System Status</h3>

          <div className="cards">
            <div
              className="card"
              onClick={() => navigate("/records?filter=uploads")}
            >
              <p>Uploads</p>
              <h1>25</h1>
            </div>

            <div
              className="card"
              onClick={() => navigate("/records?filter=success")}
            >
              <p>Successful</p>
              <h1>22</h1>
            </div>

            <div
              className="card"
              onClick={() => navigate("/records?filter=tamper")}
            >
              <p>Tamper</p>
              <h1>2</h1>
            </div>

            <div
              className="card"
              onClick={() => navigate("/records?filter=rollback")}
            >
              <p>Rollback</p>
              <h1>1</h1>
            </div>
          </div>

          <div className="server-status">
            <p>Edge Server: <span className="online">Online</span></p>
            <p>Cloud Server: <span className="online">Online</span></p>
          </div>
        </div>

        {/* ===== RIGHT : UPLOAD SECTION ===== */}
        <div className="upload-section">
          <h3>Upload Data</h3>

          <form onSubmit={handleUpload} className="upload-form">
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
            />
            <button type="submit">Upload</button>
          </form>

          {message && <p className="upload-message">{message}</p>}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
