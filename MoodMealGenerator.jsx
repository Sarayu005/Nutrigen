import './MoodMealGenerator.css';
import React, { useState } from "react";

const MoodMealGenerator = () => {
  const [moodText, setMoodText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!moodText.trim()) {
      alert("Please describe how you're feeling!");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5001/mood-meal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood_text: moodText }),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert("Server error. Make sure your backend (Flask) is running.");
    }
    setLoading(false);
  };

  return (
    <div className="mood-container">
      <textarea
        value={moodText}
        onChange={(e) => setMoodText(e.target.value)}
        placeholder="How are you feeling today?"
      ></textarea>
      <br />
      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Analyzing..." : "Generate Meal"}
      </button>

      {result && (
        <div className="mood-result">
          <p><strong>Mood:</strong> {result.mood}</p>
          <p><strong>Suggested Meal:</strong> 🍽️ {result.suggested_meal}</p>
        </div>
      )}
    </div>
  );
};

export default MoodMealGenerator;
