import React from "react";
import "../../bootstrap/css/bootstrap.min.css";

export default function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg border-bottom sticky-top "
      style={{ backgroundColor: "#780000" }}
    >
      <div className="container" style={{ backgroundColor: "#780000" }}>
        <a className="navbar-brand fw-bold" href="/">
          <div style={{ display: "flex" }}>
            <a class="navbar-brand" href="/">
              <img src="public/logo.PNG" />
            </a>
          </div>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <a className="nav-link" style={navLinkStyle} href="/">
                <b>Home</b>
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" style={navLinkStyle} href="/about">
                <b>About Us</b>
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" style={navLinkStyle} href="/products">
                <b>Products</b>
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" style={navLinkStyle} href="/contact">
                <b>Contact Us</b>
              </a>
            </li>
            <li className="nav-item ms-3">
              <a href="/profile" className="d-inline-block">
                <img src="person.jpg" alt="profile" className="border" style={profileStyle} />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

const navLinkStyle = {
  borderRadius: "10px",
  marginRight: "20px",
  color: "#FDF0D5",
};

const profileStyle = {
  width: "36px",
  height: "36px",
  borderRadius: "50%",
  objectFit: "cover",
};
