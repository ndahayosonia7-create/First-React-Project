import Button from "./Button";
import Mapping from "./Mapping";

const Welcome = () => {
  const name = "Sonia";
  const randomlist = ["Get started", "Visit Us"];
  return (
    <div className="welcome">
      <h2>Welcome to the react project.</h2>
      <h3>
        Made by:{" "}
        <strong>
          <u>IBANZE Miracle</u>
        </strong>
        &nbsp;and&nbsp;
        <strong>
          <u>INGABIRE Sonia</u>
        </strong>
      </h3>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam eius at
        quo alias dicta iste voluptates temporibus laudantium, assumenda
        delectus impedit iusto vitae ratione, inventore libero ut sit fugiat
        quod praesentium perspiciatis consectetur aspernatur eaque optio!
      </p>
      <hr color="grey" />
      <Mapping list={randomlist} />
    </div>
  );
};

export default Welcome;
