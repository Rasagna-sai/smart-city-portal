import React from "react";
import { useParams } from "react-router-dom";
import StatusTracker from "./StatusTracker";

function ComplaintDetails({ complaints, onUpdate }) {
  const { id } = useParams();
  const complaint = complaints.find((c) => c.id === Number(id));

  if (!complaint) return <p>Not found</p>;

  return (
    <div>
      <h2>{complaint.title}</h2>
      <p>{complaint.description}</p>
      <StatusTracker
        status={complaint.status}
        onChangeStatus={(s) => onUpdate(complaint.id, { status: s })}
      />
    </div>
  );
}

export default ComplaintDetails;
