import React from "react";
import "./Edit.css";

function Edit() {

  // Dummy data (will come from backend later)
  const files = [
    {
      name: "ProjectReport.pdf",
      owner: "admin",
      access: "Owner"
    },
    {
      name: "Budget.xlsx",
      owner: "admin",
      access: "Owner"
    },
    {
      name: "TeamNotes.txt",
      owner: "user1",
      access: "Shared"
    },
    {
      name: "DesignDoc.docx",
      owner: "user2",
      access: "Shared"
    }
  ];

  return (
    <div className="edit-page">

      <h2>Edit Files</h2>

      <table className="edit-table">
        <thead>
          <tr>
            <th>File Name</th>
            <th>Owner</th>
            <th>Access Type</th>
            <th>Edit</th>
          </tr>
        </thead>

        <tbody>
          {files.map((file, index) => (
            <tr key={index}>
              <td>{file.name}</td>
              <td>{file.owner}</td>
              <td>
                <span
                  className={
                    file.access === "Owner"
                      ? "access-owner"
                      : "access-shared"
                  }
                >
                  {file.access}
                </span>
              </td>
              <td>
                <button className="edit-btn">Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Edit;
