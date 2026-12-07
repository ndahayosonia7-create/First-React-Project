import { useState } from "react";

const CheckboxForm = () => {
  const options = ["Reading", "Sports", "Music", "Travel"];
  const [selectedOptions, setSelectedOptions] = useState([]);

  const updateOptions = (option, isChecked) => {
    if (isChecked) {
      setSelectedOptions((currentOptions) => [...currentOptions, option]);
    } else {
      setSelectedOptions((currentOptions) =>
        currentOptions.filter((item) => item !== option),
      );
    }
  };

  return (
    <section className="demo-card">
      <p className="exercise-number">Question 15</p>
      <h2>Choose your interests</h2>

      <form onSubmit={(event) => event.preventDefault()}>
        <div className="checkbox-options">
          {options.map((option) => (
            <label className="checkbox-option" key={option}>
              <input
                type="checkbox"
                checked={selectedOptions.includes(option)}
                onChange={(event) =>
                  updateOptions(option, event.target.checked)
                }
              />
              {option}
            </label>
          ))}
        </div>
      </form>

      <div className="selected-options" aria-live="polite">
        <h3>Selected options</h3>
        {selectedOptions.length > 0 ? (
          <ul>
            {selectedOptions.map((option) => (
              <li key={option}>{option}</li>
            ))}
          </ul>
        ) : (
          <p>No options selected yet.</p>
        )}
      </div>
    </section>
  );
};

export default CheckboxForm;
