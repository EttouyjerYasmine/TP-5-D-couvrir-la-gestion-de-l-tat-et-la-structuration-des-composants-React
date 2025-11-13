import React from "react";
import SignupForm from "./SignupForm";
import TemperatureConverter from "./TemperatureConverter";
import Profile from "./Profile";
import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
  return (
    <div>
      <h1>Mini TP React</h1>
      <SignupForm />
      <hr />
      <TemperatureConverter />
      <hr />
      <Profile />
    </div>
  );
};

export default App;
