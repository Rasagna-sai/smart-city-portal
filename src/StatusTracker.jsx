import React from "react";

function StatusTracker({ status, onChangeStatus }) {
  const statuses = ["Open", "In Progress", "Resolved"];

  return (
    <div>
      {statuses.map((s) => (
        <button key={s} onClick={() => onChangeStatus(s)} style={{ margin: "4px", background: s === status ? "lightgreen" : "white" }}>
          {s}
        </button>
      ))}
    </div>
  );
}
export default StatusTracker;
