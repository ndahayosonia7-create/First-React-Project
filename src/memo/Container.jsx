import React from "react";
import Child from "./Child";
import CounterList from "./CounterList";
import ToDoList from "./ToDoList";
import HeavyCalculation from "./HeavyCalculation";
import LiveTime from "./LiveTime";

const Container = () => {
  return (
    <main className="memo-page">
      <header className="page-heading">
        <h1>Memoization examples</h1>
      </header>
      <div className="memo-grid">
        <section className="demo-card">
          <p className="exercise-number">Question 21</p>
          <h2>Memoized child</h2>
          <Child />
        </section>
        <section className="demo-card">
          <p className="exercise-number">Question 22</p>
          <h2>Counter and list</h2>
          <CounterList />
        </section>
        <HeavyCalculation />
        <LiveTime />
        <section className="demo-card">
          <p className="exercise-number">Question 24</p>
          <h2>Memoized to-do list</h2>
          <ToDoList />
        </section>
      </div>
    </main>
  );
};

export default Container;
