import React from "react";
import "./Records.css";

function Records() {

  // Sample records (Later will come from DB/Backend)
  const files = [
    { name: "Report1.pdf", date: "2025-01-10", status: "Valid", server: "Cloud" },
    { name: "Image23.png", date: "2025-01-12", status: "Tampered", server: "Edge" },
    { name: "Notes.txt", date: "2025-01-15", status: "Valid", server: "Edge + Cloud" }
  ];

  return (
    <div className="records-page">

      <h2>Uploaded Records</h2>

      <table className="records-table">
        <thead>
          <tr>
            <th>File Name</th>
            <th>Upload Date</th>
            <th>Status</th>
            <th>Stored In</th>
            <th>View</th>
            <th>Verify</th>
          </tr>
        </thead>

        <tbody>
          {files.map((file, index) => (
            <tr key={index}>
              <td>{file.name}</td>
              <td>{file.date}</td>
              
              <td>
                <span className={
                  file.status === "Valid" ? "status-valid" : "status-tampered"
                }>
                  {file.status}
                </span>
              </td>

              <td>{file.server}</td>

              <td><button className="view-btn">View</button></td>
              <td><button className="verify-btn">Verify</button></td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Records;
