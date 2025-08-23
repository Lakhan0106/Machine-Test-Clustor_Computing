import React, { useState } from "react";
import "./login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null); 
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("Login response:", data);

      if (res.ok && data.token) {
  
        localStorage.setItem("token", data.token);

  
        fetchUserDetails(data.token);
      } else {
        alert(data.msg || "Login failed");
      }
    } catch (error) {
      console.error("Error logging in:", error);
      alert("Something went wrong. Try again!");
    } finally {
      setLoading(false);
    }
  };

  const fetchUserDetails = async (token) => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/me", {
        method: "GET",
        headers: { "x-auth-token": token },
      });

      const userData = await res.json();
      console.log("Fetched user details:", userData);
      setUser(userData);
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        {!user ? (
          <>
            <h2 className="login-title">Welcome Back 👋</h2>
            <p className="login-subtitle">Login to continue</p>

            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="login-btn" disabled={loading}>
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <p className="signup-text">
              Don’t have an account? <a href="/signup">Sign up</a>
            </p>
          </>
        ) : (
          <div className="user-details">
            <h2>Welcome 🎉</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>User ID:</strong> {user._id}</p>

            <button
              className="login-btn"
              onClick={() => {
                localStorage.removeItem("token");
                setUser(null);
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
