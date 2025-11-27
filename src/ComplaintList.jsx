import React from "react";
import { Link } from "react-router-dom";

function ComplaintList({ complaints, onDelete }) {
  return (
    <div>
      <h2>Complaints</h2>
      <table border="1" style={{ width: "100%" }}>
        <thead><tr><th>ID</th><th>Title</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          {complaints.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td><Link to={`/complaint/${c.id}`}>{c.title}</Link></td>
              <td>{c.status}</td>
              <td><button onClick={() => onDelete(c.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default ComplaintList;
