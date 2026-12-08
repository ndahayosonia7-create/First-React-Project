import React from "react";
import Button from "./Button";

const HobbiesList = () => {
  const Hobbies = [
    "Singing",
    "Praying Music",
    "Cooking",
    "Dancing",
    "Watching Comedy",
  ];
  return (
    <div className="Hobbies">
      <p className="exercise-number">Question 2</p>
      <div className="flex-between">
        <div>
          <h3>Hobbies</h3>
          <span>
            <i>This is a list of what you enjoy to do.</i>
          </span>
        </div>
        <div className="flex-col">
          <p className="exercise-number">Question 3</p>
          <Button>
            <i className="fa-solid fa-plus"></i> Add
          </Button>
        </div>
      </div>
      <ol>
        {Hobbies.map((item, idx) => (
          <HobbyItem key={idx} data={item} idx={idx} />
        ))}
      </ol>
    </div>
  );
};

export const HobbyItem = ({ data, idx }) => {
  return <li>{data}</li>;
};

export default HobbiesList;
