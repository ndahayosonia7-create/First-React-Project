import React from "react";

const Login = () => {
  return (
    <div>
      <p className="exercise-number">Question 11</p>
      <h2>Login Page</h2>
      <form>
        <label>
          Username:
          <input type="text" placeholder="Username" />
        </label>
        <label>
          Password:
          <input type="password" placeholder="Password" />
        </label>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};


export default Login;
