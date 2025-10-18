import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import authService from "./services/authService.ts";

const Welcome = () => {
  const { username } = useParams();
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
    navigate("/");
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg p-4 rounded-3 text-center">
            <h2 className="mb-4 text-success">Welcome, {username}!</h2>

            <div className="d-grid col-8 mx-auto">
              <Link to={`/todos/${username}`} className="btn btn-primary mb-3">
                Manage Your Todos
              </Link>

              <button onClick={handleLogout} className="btn btn-outline-danger">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
