import { useState } from "react";

function App() {
  const [submitted, setSubmitted] = useState(false);
  const [carbonScore, setCarbonScore] = useState(0);
  const [recommendation, setRecommendation] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    transport: "car",
    electricity: "",
    food: "vegetarian",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const calculateFootprint = () => {
    let score = 0;

    if (formData.transport === "car") score += 50;
    if (formData.transport === "bus") score += 25;
    if (formData.transport === "bike") score += 10;
    if (formData.transport === "walk") score += 5;

    score += Number(formData.electricity || 0) * 0.2;

    if (formData.food === "nonveg") score += 30;
    else score += 10;

    let advice = "";

    if (score > 100) {
      advice =
        "Your carbon footprint is high. Focus on reducing car travel and electricity consumption.";
    } else if (score > 60) {
      advice =
        "Good start! Try using public transport more often and reduce energy waste.";
    } else {
      advice =
        "Excellent! Your lifestyle is already eco-friendly. Keep it up.";
    }

    setCarbonScore(score.toFixed(1));
    setRecommendation(advice);
    setSubmitted(true);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          margin: "auto",
          background: "#1e293b",
          padding: "30px",
          borderRadius: "15px",
        }}
      >
        <h1 style={{ textAlign: "center" }}>🌱 EcoBuddy AI</h1>

        <p style={{ textAlign: "center", color: "#cbd5e1" }}>
          Your Personal Carbon Footprint Assistant
        </p>

        {!submitted ? (
          <>
            <h2>Carbon Assessment</h2>

            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              style={inputStyle}
            />

            <label>Transportation</label>
            <select
              name="transport"
              value={formData.transport}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="car">Car</option>
              <option value="bus">Bus</option>
              <option value="bike">Bike</option>
              <option value="walk">Walk</option>
            </select>

            <label>Monthly Electricity Units</label>
            <input
              type="number"
              name="electricity"
              placeholder="Example: 120"
              value={formData.electricity}
              onChange={handleChange}
              style={inputStyle}
            />

            <label>Food Habit</label>
            <select
              name="food"
              value={formData.food}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="vegetarian">Vegetarian</option>
              <option value="nonveg">Non Vegetarian</option>
            </select>

            <button
              onClick={calculateFootprint}
              style={{
                width: "100%",
                padding: "14px",
                marginTop: "20px",
                background: "#22c55e",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "16px",
              }}
            >
              Calculate My Carbon Footprint
            </button>
          </>
        ) : (
          <>
            <h2>Hello {formData.name} 👋</h2>

            <div
              style={{
                background: "#334155",
                padding: "20px",
                borderRadius: "10px",
                marginTop: "20px",
              }}
            >
              <h3>Carbon Score</h3>

              <h1 style={{ color: "#22c55e" }}>{carbonScore}</h1>

              <p>{recommendation}</p>
            </div>

            <button
              onClick={() => setSubmitted(false)}
              style={{
                width: "100%",
                padding: "14px",
                marginTop: "20px",
                background: "#3b82f6",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              Take Assessment Again
            </button>
          </>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  marginBottom: "16px",
  borderRadius: "8px",
  border: "none",
};

export default App;