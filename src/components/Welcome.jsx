import Button from "./Button";
import Mapping from "./Mapping";

const Welcome = () => {
  const name = "Sonia";
  const randomlist = ["Heyyo", "Hello", "Wowowo", "Keys", "manna"];
  return (
    <div className="welcome">
      <h2>Welcome, {name}</h2>
      <Button color="blue" bg="#CCA700">
        Get Started
      </Button>
      <Mapping list={randomlist} />
    </div>
  );
};

export default Welcome;
