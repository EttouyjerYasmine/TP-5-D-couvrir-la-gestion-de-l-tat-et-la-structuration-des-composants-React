import React, { useState } from "react";

const TemperatureConverter = () => {
  const [temp, setTemp] = useState({ celsius: "", fahrenheit: "" });

  const handleCelsiusChange = (e) => {
    const c = e.target.value;
    setTemp({
      celsius: c,
      fahrenheit: c !== "" ? (c * 9/5 + 32).toFixed(2) : ""
    });
  };

  const handleFahrenheitChange = (e) => {
    const f = e.target.value;
    setTemp({
      celsius: f !== "" ? ((f - 32) * 5/9).toFixed(2) : "",
      fahrenheit: f
    });
  };

  return (
    <div>
      <input
        type="number"
        placeholder="Celsius"
        value={temp.celsius}
        onChange={handleCelsiusChange}
      />
      <input
        type="number"
        placeholder="Fahrenheit"
        value={temp.fahrenheit}
        onChange={handleFahrenheitChange}
      />
    </div>
  );
};

export default TemperatureConverter;
