import React, { useState } from "react";

const ValidatedForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordRegex = /^.{6,}$/;

  const check = (e) => {
    e.preventDefault();

    if (!emailRegex.test(email)) {
      setError("Invalid email");
      return;
    }

    if (!passwordRegex.test(password)) {
      setError("Invalid Password, at least 6 characters");
      return;
    }

    setError("");
    alert("Submitted successfully");
    return;
  };

  return (
    <div>
      <p className="exercise-number">Question 13</p>
      <h2>Validated Form</h2>
      <form onSubmit={check}>
        <label>
          Email:
          <input
            type="text"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Password:
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <p style={{ color: "red", fontStyle: "italic", margin: 3 }}>{error}</p>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default ValidatedForm;
