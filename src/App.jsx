import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import ComplaintList from "./ComplaintList";
import AddComplaint from "./AddComplaint";
import ComplaintDetails from "./ComplaintDetails";
import Analytics from "./Analytics";

function App() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/complaints")
      .then((res) => res.json())
      .then((data) => setComplaints(data));
  }, []);

  const handleAddComplaint = async (newComplaint) => {
    const res = await fetch("http://localhost:3001/complaints", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newComplaint),
    });
    const data = await res.json();
    setComplaints((prev) => [...prev, data]);
  };

  const handleUpdateComplaint = async (id, updatedFields) => {
    const res = await fetch(`http://localhost:3001/complaints/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedFields),
    });
    const data = await res.json();
    setComplaints((prev) => prev.map((c) => (c.id === id ? data : c)));
  };

  const handleDeleteComplaint = async (id) => {
    await fetch(`http://localhost:3001/complaints/${id}`, { method: "DELETE" });
    setComplaints((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<ComplaintList complaints={complaints} onDelete={handleDeleteComplaint} />} />
        <Route path="/add" element={<AddComplaint onAdd={handleAddComplaint} />} />
        <Route path="/complaint/:id" element={<ComplaintDetails complaints={complaints} onUpdate={handleUpdateComplaint} />} />
        <Route path="/analytics" element={<Analytics complaints={complaints} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
