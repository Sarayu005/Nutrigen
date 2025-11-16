import React from "react";
import MoodMealGenerator from "../components/MoodMealGenerator";

function MoodMealPage() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>🧘 Mood-Based Meal Generator</h1>
      <p>Describe how you feel, and NutriGen will suggest a meal that matches your mood!</p>
      <MoodMealGenerator />
    </div>
  );
}

export default MoodMealPage;
