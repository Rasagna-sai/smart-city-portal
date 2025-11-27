import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddComplaint({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ title, description, status: "Open" });
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: "300px", display: "flex", flexDirection: "column", gap: "8px" }}>
      <h2>Add Complaint</h2>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
      <button type="submit">Submit</button>
    </form>
  );
}

export default AddComplaint;
