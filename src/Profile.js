import React from "react";
import "./Profile.css";

function Profile() {
  return (
    <div className="profile-page">

      <h2>User Profile</h2>

      {/* User Info */}
      <div className="profile-card">
        <h3>User Information</h3>
        <p><b>Username:</b> admin</p>
        <p><b>Role:</b> Owner</p>
        <p><b>Email:</b> admin@edgeverify.com</p>
      </div>

      {/* Upload Stats */}
      <div className="profile-card">
        <h3>Upload Summary</h3>
        <p><b>Total Files Uploaded:</b> 25</p>
        <p><b>Total Servers Connected:</b> 2</p>
      </div>

      {/* Server-wise Success */}
      <div className="profile-card">
        <h3>Server-wise Successful Uploads</h3>
        <table>
          <thead>
            <tr>
              <th>Server</th>
              <th>Successful Uploads</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Edge Server</td>
              <td>15</td>
            </tr>
            <tr>
              <td>Cloud Server</td>
              <td>10</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Profile;
