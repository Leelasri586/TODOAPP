import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import authService from "./services/authService.ts";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (authService.isAuthenticated()) {
      navigate(`/welcome/${authService.getCurrentUser()}`);
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = authService.authenticate(username, password);
    if (result.success) {
      navigate(`/welcome/${username}`);
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-lg p-4 rounded-3">
            <h3 className="text-center mb-4 text-primary">Login</h3>

            {error && (
              <div className="alert alert-danger text-center py-2">{error}</div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="d-grid">
                <button type="submit" className="btn btn-primary">
                  Login
                </button>
              </div>
            </form>

            <p className="text-center mt-3 text-muted">
              Don’t have an account?{" "}
              <a href="/register" className="text-decoration-none">
                Register
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
