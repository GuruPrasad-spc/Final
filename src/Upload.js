import React, { useState } from "react";
import "./Upload.css";

function Upload() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleUpload = (e) => {
    e.preventDefault();

    if (!file) {
      setMessage("Please select a file");
      return;
    }

    // Dummy success (backend will be added later)
    setMessage(`File "${file.name}" uploaded successfully and verified at edge`);
    setFile(null);
  };

  return (
    <div className="upload-page">

      <h2>Upload Data</h2>

      <form className="upload-form" onSubmit={handleUpload}>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button type="submit">Upload</button>
      </form>

      {message && <p className="upload-message">{message}</p>}

      <div className="upload-info">
        <p>✔ Data is first verified at the Edge</p>
        <p>✔ SHA-256 hash is generated</p>
        <p>✔ Only verified data is sent to the Cloud</p>
      </div>

    </div>
  );
}

export default Upload;
