import React from "react";
import Login from "./Login";
import ControlledForm from "./ControlledForm";
import ValidatedForm from "./ValidatedForm";
import StepByStep from "./StepByStep";
import CheckboxForm from "./CheckboxForm";
import RegistrationForms from "./RegistrationForms";

const Forms = () => {
  return (
    <main className="forms-page">
      <header className="page-heading">
        <h1>Forms and registration</h1>
      </header>
      <div className="forms">
        <Login />
        <ControlledForm />
        <ValidatedForm />
        <StepByStep />
        <CheckboxForm />
        <RegistrationForms />
      </div>
    </main>
  );
};

export default Forms;
