import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "12px", background: "#222", color: "white", display: "flex", gap: "20px" }}>
      <Link to="/" style={{ color: "white" }}>Home</Link>
      <Link to="/add" style={{ color: "white" }}>Add Complaint</Link>
      <Link to="/analytics" style={{ color: "white" }}>Analytics</Link>
    </nav>
  );
}

export default Navbar;
