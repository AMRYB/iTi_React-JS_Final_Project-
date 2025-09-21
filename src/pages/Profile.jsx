import React from "react";
import "../../bootstrap/css/bootstrap.min.css";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div>
      <div className="profile-card bg-white text-center">
        <div
          style={{
            backgroundColor: "#780000",
            paddingTop: "50px",
            paddingBottom: "30px",
          }}
        >
          <img
            src="person.jpg"
            alt="User Profile"
            className="profile-pic mb-3"
            style={{ width: "70px", borderRadius: "50%" }}
          />
          <h3 className="fw-bold" style={{ color: "#fff" }}>
            {user?.name || "User"}
          </h3>
          <p style={{ color: "#fff" }}>{user?.email || "user@example.com"}</p>
        </div>

        <h5 style={{ paddingTop: "30px", color: "#780000" }}>
          <b>Account Details</b>
        </h5>
        <p>
          <strong>Username:</strong> {user?.name || "Unknown"}
        </p>
        <p>
          <strong>Joined:</strong> January 2025
        </p>
        <p>
          <strong>Orders:</strong> 12
        </p>
        <p>
          <strong>Wishlist:</strong> 5 products
        </p>

        <div className="d-flex justify-content-center gap-2 mt-4">
          <Link
            to="/profile/edit"
            className="btn btn-success"
            style={{ backgroundColor: "#780000" }}
          >
            Edit Profile
          </Link>

          <button onClick={handleLogout} className="btn btn-outline-danger">
            Logout
          </button>
        </div>
        <div className="mt-3">
          <Link to="/" className="btn btn-link">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Profile;
