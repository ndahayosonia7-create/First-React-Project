import Button from "./Button";
import Mapping from "./Mapping";

const Welcome = () => {
  const name = "Sonia";
  const randomlist = ["Heyyo", "Hello", "Wowowo", "Keys", "manna"];
  return (
    <div className="welcome">
      <h2>Welcome, {name}</h2>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam eius at
        quo alias dicta iste voluptates temporibus laudantium, assumenda
        delectus impedit iusto vitae ratione, inventore libero ut sit fugiat
        quod praesentium perspiciatis consectetur aspernatur eaque optio!
      </p>
      <Button color="blue" bg="#CCA700">
        Get Started
      </Button>
      <hr color="grey" />
      <Mapping list={randomlist} />
    </div>
  );
};

export default Welcome;
