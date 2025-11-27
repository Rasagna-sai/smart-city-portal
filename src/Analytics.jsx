import React from "react";

function Analytics({ complaints }) {
  return (
    <div>
      <h2>Analytics</h2>
      <p>Total complaints: {complaints.length}</p>
    </div>
  );
}

export default Analytics;
