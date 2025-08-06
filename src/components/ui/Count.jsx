import { useSelector } from "react-redux";
import React from "react";
import { Link } from "react-router-dom";

function Count() {
  const { meetings } = useSelector((state) => state.card);
  const meetingsCount = meetings.length;
  return (
    <div>
      <Link
        to="/CardPage"
        className="text-purple-950 text-l font-black px-3 py-2 border-purple-950"
      >
        
        Total Meetings-{meetingsCount}
      </Link>
    </div>
  );
}

export default Count;
