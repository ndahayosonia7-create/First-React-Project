import React, { useState } from "react";
import Button from "../components/Button";

const ToDoList = () => {
  const [todolist, setTodolist] = useState(["cooking"]);
  const [newtodoValue, setNewtodoValue] = useState("");

  const ChangeTodolistValue = (e) => {
    setNewtodoValue(e.target.value);
  };

  const addTodolist = () => {
    setTodolist((prev) => [...prev, newtodoValue]);
    setNewtodoValue("");
  };

  const deleteItem = (item) => {
    setTodolist((prev) => prev.filter((d) => d !== item));
  };

  return (
    <div>
      <h4>To-Do List</h4>

      <article>
        <div className="flex">
          <input
            type="text"
            value={newtodoValue}
            onChange={(e) => ChangeTodolistValue(e)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTodolist();
            }}
          />
          <Button onClick={addTodolist}>clear</Button>
        </div>
      </article>

      <ul>
        {todolist.map((item, idx) => {
          return (
            <li key={idx}>
              <button onClick={() => deleteItem(item)}>
                <i className="fa-solid fa-x"></i>
              </button>
              {item}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ToDoList;
