import { useState } from "react";

const RegistrationForms = () => {
  const [message, setMessage] = useState("");

  const submitForm = (event, formName) => {
    event.preventDefault();
    setMessage(`${formName} form submitted.`);
  };

  return (
    <section className="demo-card registration-section">
      <h2>Registration forms</h2>
      {message && (
        <p className="success-message" role="status">
          {message}
        </p>
      )}

      <div className="registration-grid">
        <form onSubmit={(event) => submitForm(event, "Lecturer")}>
          <p className="exercise-number">Question 26</p>
          <h3>Lecturer</h3>
          <label>
            Name
            <input type="text" name="lecturerName" required />
          </label>
          <label>
            Email
            <input type="email" name="lecturerEmail" required />
          </label>
          <label>
            Subject
            <input type="text" name="subject" required />
          </label>
          <label>
            Phone number
            <input
              type="tel"
              name="lecturerPhone"
              inputMode="numeric"
              pattern="[0-9]+"
              title="Enter numbers only."
              required
            />
          </label>
          <button type="submit">Register lecturer</button>
        </form>

        <form onSubmit={(event) => submitForm(event, "Student")}>
          <p className="exercise-number">Question 27</p>
          <h3>Student</h3>
          <label>
            First name
            <input type="text" name="firstName" required />
          </label>
          <label>
            Last name
            <input type="text" name="lastName" required />
          </label>
          <label>
            Email
            <input type="email" name="studentEmail" required />
          </label>
          <label>
            Student ID
            <input
              type="text"
              name="studentId"
              pattern="[A-Za-z0-9]+"
              title="Use letters and numbers only."
              required
            />
          </label>
          <label>
            Date of birth
            <input type="date" name="dateOfBirth" required />
          </label>
          <button type="submit">Register student</button>
        </form>

        <form onSubmit={(event) => submitForm(event, "Driver")}>
          <p className="exercise-number">Question 28</p>
          <h3>Driver</h3>
          <label>
            Name
            <input type="text" name="driverName" required />
          </label>
          <label>
            License number
            <input type="text" name="licenseNumber" required />
          </label>
          <label>
            Phone number
            <input
              type="tel"
              name="driverPhone"
              inputMode="numeric"
              pattern="[0-9]+"
              title="Enter numbers only."
              required
            />
          </label>
          <label>
            Vehicle type
            <select name="vehicleType" defaultValue="" required>
              <option value="" disabled>
                Choose a vehicle
              </option>
              <option value="Car">Car</option>
              <option value="Truck">Truck</option>
              <option value="Motorcycle">Motorcycle</option>
            </select>
          </label>
          <button type="submit">Register driver</button>
        </form>

        <form onSubmit={(event) => submitForm(event, "Book")}>
          <p className="exercise-number">Question 29</p>
          <h3>Book</h3>
          <label>
            Book title
            <input type="text" name="bookTitle" required />
          </label>
          <label>
            Author
            <input type="text" name="author" required />
          </label>
          <label>
            ISBN
            <input type="text" name="isbn" required />
          </label>
          <label>
            Published year
            <input
              type="text"
              name="publishedYear"
              inputMode="numeric"
              pattern="[0-9]{4}"
              title="Enter a four-digit year."
              required
            />
          </label>
          <button type="submit">Register book</button>
        </form>

        <form onSubmit={(event) => submitForm(event, "Module")}>
          <p className="exercise-number">Question 30</p>
          <h3>Module</h3>
          <label>
            Module name
            <input type="text" name="moduleName" required />
          </label>
          <label>
            Module code
            <input type="text" name="moduleCode" required />
          </label>
          <label>
            Description
            <textarea name="description" rows="3" required />
          </label>
          <label>
            Credits
            <input type="number" name="credits" required />
          </label>
          <button type="submit">Register module</button>
        </form>
      </div>
    </section>
  );
};

export default RegistrationForms;
