
import React from "react";

function MentorCard({ name, role, expertise, style }) {
  return (
    <div className="mentor-card" style={style}>

      <div className="mentor-icon">
        {name.charAt(0)}
      </div>

      <h3>{name}</h3>

      <p className="mentor-role">{role}</p>

      <p className="mentor-expertise">
        Keahlian: {expertise}
      </p>

    </div>
  );
}

export default MentorCard;
