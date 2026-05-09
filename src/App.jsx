import { useState } from "react";
import "./App.css";

function App() {
  const [exp, setExp] = useState("");
  const [salary, setSalary] = useState("");

  const predictSalary = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          YearsExperience: exp,
        }),
      });

      const data = await response.json();

      setSalary(
        "Predicted Salary: ₹ " +
          Math.round(data.PredictedSalary).toLocaleString()
      );
    } catch (error) {
      setSalary("Server Error");
    }
  };

  return (
    <div className="container">
      <h1>
        Salary <span>Predictor</span>
      </h1>

      <div className="card">
        <input
          type="number"
          placeholder="Enter Years of Experience"
          value={exp}
          onChange={(e) => setExp(e.target.value)}
        />

        <button onClick={predictSalary}>
          Predict Salary
        </button>

        <h2>{salary}</h2>
      </div>
    </div>
  );
}

export default App;