import React, { useState } from "react";

const Form = () => {
  const [data, setData] = useState({
    names: "",
    email: "",
    message: "",
  });

  function nameOnChange(e) {
    setData((prev) => ({
      ...prev,
      names: e.target.value,
    }));
  }
  function emailOnChange(e) {
    setData((prev) => ({
      ...prev,
      email: e.target.value,
    }));
  }
  function messageOnChange(e) {
    setData((prev) => ({
      ...prev,
      message: e.target.value,
    }));
  }

  function submit(event) {
    event.preventDefault();
    console.log(data);
    alert("Data displayed in the console");
    setData({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <section className="form">
      <form className="console-form" onSubmit={submit}>
        <p className="exercise-number">Question 9</p>
        <h2>Reach out to us!</h2>
        <label htmlFor="name">
          <span>Full names</span>
          <input
            type="text"
            id="name"
            placeholder="Full name"
            onChange={(e) => nameOnChange(e)}
          />
        </label>

        <label htmlFor="email">
          <span>E-mail</span>
          <input
            type="email"
            id="email"
            placeholder="Email"
            onChange={(e) => emailOnChange(e)}
          />
        </label>

        <label htmlFor="message">
          <span>Message</span>
          <textarea
            id="message"
            placeholder="Write your message ..."
            onChange={(e) => messageOnChange(e)}
          ></textarea>
        </label>

        <button type="submit">Submit</button>
      </form>
    </section>
  );
};

export default Form;
