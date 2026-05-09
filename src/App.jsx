import { useState } from "react";
import "./App.css";

const API_URL = "https://render-demo1-j9th.onrender.com/predict";

function App() {
  const [exp, setExp] = useState("");
  const [salary, setSalary] = useState("");

  const predictSalary = async () => {
    if (exp === "") {
      setSalary("Please enter experience");
      return;
    }

    try {
      const response = await fetch(API_URL, {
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