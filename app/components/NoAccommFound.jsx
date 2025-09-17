import React from "react";

export default function NoAccommFound({ handleReset }) {

  return (
    <div className="no-accomm-found">
      <span>No Accommodations Found with search criteria</span>
      <button onClick={() => handleReset()}>Restart Search</button>
    </div>
  );
}
