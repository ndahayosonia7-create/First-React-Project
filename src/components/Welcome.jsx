import Button from "./Button";
import Mapping from "./Mapping";

export const Welcome = () => {
  const name = "Sonia";
  const randomlist = ["Heyyo", "Hello", "Wowowo", "Keys", "manna"];
  return (
    <div className="welcome">
      <h2>Welcome, {name}</h2>
      <Button text="Get Started" color="blue" bg="#CCA700" />
      <Mapping list={randomlist} />
    </div>
  );
};

export const TodayDate = () => {
  return <div className="date">{new Date().toTimeString().toString()}</div>;
};
