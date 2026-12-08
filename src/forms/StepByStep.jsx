import React, { useState } from "react";
import Button from "../components/Button";

const StepByStep = () => {
  const [step, setStep] = useState(1);
  return (
    <div style={{ flexBasis: 400 }}>
      <p className="exercise-number">Question 14</p>
      <h2>Full detailed Login (Step by Step)</h2>
      <p className="step-flag">{step} of 4</p>
      <form action="">
        {step === 1 && (
          <div>
            <label>
              First name:
              <input type="text" placeholder="First name" />
            </label>
            <label>
              Second name:
              <input type="text" placeholder="second name" />
            </label>
          </div>
        )}
        {step === 2 && (
          <div>
            <label>
              Address:
              <input type="text" placeholder="Home" />
            </label>
          </div>
        )}
        {step === 3 && (
          <div>
            <label>
              Payment information:
              <select>
                <option>Momo</option>
                <option>Airtel</option>
                <option>Bank</option>
              </select>
            </label>
            <label>
              Account Name:
              <input type="text" placeholders="Enter account names" />
            </label>
            <label>
              Account number:
              <input type="text" placeholder="Enter account number" />
            </label>
          </div>
        )}
        {step === 4 && (
          <div>
            <label>
              By clicking <b>Submit</b>, you agree to the{" "}
              <a href="#">Terms and conditions</a> of our website, and the way
              we handle user data.
            </label>
          </div>
        )}

        <div className="flex">
          <Button
            className="mt-20"
            onClick={() => {
              if (step > 1) setStep(step - 1);
            }}
            disabled={step == 1}
            type="button"
          >
            Back
          </Button>

          <Button
            className="mt-20"
            onClick={() => {
              if (step < 4) setStep(step + 1);
            }}
            disabled={step > 4}
            type="button"
          >
            {step < 4 ? "Next" : "Submit"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default StepByStep;
