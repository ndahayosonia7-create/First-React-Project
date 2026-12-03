import React, { memo, useState } from "react";

const DisplayList = memo(function DisplayList({ list }) {
  console.log("list called");
  return (
    <ul>
      {list.map((item, idx) => (
        <li key={idx}>{item}</li>
      ))}
    </ul>
  );
});

const list = ["Sonia", "Helene", "Cyusa", "Lisa"];



const CounterList = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Counter.</h2>
      <h3>{count}</h3>
      <button onClick={() => setCount(count - 1)}>
        <i className="fa-solid fa-minus"></i>
      </button>
      <button onClick={() => setCount(count + 1)}>
        <i className="fa-solid fa-plus"></i>
      </button>

      <article>
        <DisplayList list={list} />
      </article>
    </div>
  );
};

export default CounterList;
