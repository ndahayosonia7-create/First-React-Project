import React from "react";

const Profile = ({ name, age, email }) => {
  return (
    <div className="profile-card">
      <div className="profile">
        <i className="fa-solid fa-user"></i>
      </div>
      <div>
        <p className="exercise-number">Question 4</p>
        <h3>{name ?? "undefined"}</h3>
        <p>{age ?? "null"} years old</p>
        <p>{email ?? null}</p>
      </div>
    </div>
  );
};

export default Profile;

// if (name) {
//   print(name);
// } else {
//   print(name);
// }

// name ?? "no name";
