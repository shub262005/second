import React from "react";

const StudentProfile = ({ name, age, grade, major, hobbies, image }) => {
  return (
    <div className="student-profile">
      <div className="profile-header">
        <img src={image} alt={`${name}'s profile`} className="profile-image" />
        <h2>{name}</h2>
      </div>
      <div className="profile-details">
        <p><strong>Age:</strong> {age}</p>
        <p><strong>Grade:</strong> {grade}</p>
        <p><strong>Major:</strong> {major}</p>
        <p><strong>Hobbies:</strong> {hobbies.join(", ")}</p>
      </div>
    </div>
  );
};

export default StudentProfile;
