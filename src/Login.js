import React, { useState } from "react";
import "./Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

      if (username === "admin" && password === "admin123") {
      setMessage("Login Successful");

      setTimeout(() => {
        alert("Redirecting to Dashboard");
      }, 500);
    } else {
      setMessage("Invalid Credentials");
    }

  //   try {
  //     const response = await fetch("http://localhost:8000/login", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         username: username,
  //         password: password,
  //       }),
  //     });

  //     const data = await response.json();

  //     if (response.ok) {
  //       // Store JWT token
  //       localStorage.setItem("token", data.token);

  //       setMessage("Login Successful");

  //       // Redirect to dashboard
  //       setTimeout(() => {
  //         window.location.href = "/dashboard";
  //       }, 800);
  //     } else {
  //       setMessage(data.detail || "Invalid credentials");
  //     }
  //   } catch (error) {
  //     setMessage("Edge server not reachable");
  //   } finally {
  //     setLoading(false);
  //   }
   };

  return (
    <div className="login-container">
      <h2>EdgeVerify</h2>
      <p className="tagline">Latency-Aware Data Integrity System</p>

      <form onSubmit={handleLogin} className="login-form">
        <input
          type="text"
          placeholder="Username / Email"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default Login;
