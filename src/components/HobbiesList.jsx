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
      <div className="flex-between">
        <div>
          <h3>Hobbies</h3>
          <span>
            <i>This is a list of what you enjoy to do.</i>
          </span>
        </div>
        <Button>
          <i className="fa-solid fa-plus"></i> Add
        </Button>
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
  return <li key={idx}>{data}</li>;
};

export default HobbiesList;
