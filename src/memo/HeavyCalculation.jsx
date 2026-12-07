import { memo, useState } from "react";

const CalculationResult = memo(function CalculationResult({ limit }) {
  let total = 0;

  for (let number = 1; number <= limit; number += 1) {
    total += number;
  }

  return (
    <p className="calculation-result">
      Sum from 1 to {limit.toLocaleString()}:{" "}
      <strong>{total.toLocaleString()}</strong>
    </p>
  );
});

const HeavyCalculation = () => {
  const [limit, setLimit] = useState(50000);
  const [clicks, setClicks] = useState(0);

  return (
    <section className="demo-card">
      <p className="exercise-number">Question 23</p>
      <h2>Heavy calculation</h2>
      <p>
        The result component only recalculates when its limit changes. Click the
        button to update this page without changing that prop.
      </p>
      <label className="short-input">
        Calculate the sum up to
        <input
          type="number"
          min="1"
          max="100000"
          value={limit}
          onChange={(event) =>
            setLimit(Math.min(Number(event.target.value), 100000))
          }
        />
      </label>
      <CalculationResult limit={limit} />
      <button type="button" onClick={() => setClicks(clicks + 1)}>
        Update unrelated count ({clicks})
      </button>
    </section>
  );
};

export default HeavyCalculation;
