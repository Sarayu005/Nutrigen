import React, { useState } from "react";
import axios from "axios";
import "./NutritionInfo.css";

const NutritionInfo = () => {
  const [query, setQuery] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [nutritionData, setNutritionData] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // -------------------------------
  // Handle Image Upload
  // -------------------------------
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);

    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // -------------------------------
  // Predict food from image
  // -------------------------------
  const detectFoodFromImage = async () => {
    if (!imageFile) {
      setErrorMsg("Please upload an image.");
      return null;
    }

    const formData = new FormData();
    formData.append("file", imageFile);

    try {
      const response = await axios.post(
        "http://localhost:8000/predict",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      return response.data.predicted_food;
    } catch (error) {
      console.error(error);
      setErrorMsg("Image recognition failed.");
      return null;
    }
  };

  // --------------------------------
  // Search Nutrition Info
  // --------------------------------
  const handleSearch = async (inputFood = null) => {
    const foodItem = inputFood || query;

    if (!foodItem.trim()) {
      setErrorMsg("Please enter a food item or upload an image.");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setNutritionData("");

    try {
      const response = await axios.post(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          model: "deepseek/deepseek-v3.2-exp",
          messages: [
            {
              role: "system",
              content: `
                You are a certified nutritionist. Return a well-formatted, human-readable nutrition report (NOT JSON).
                Use clear headings and paragraphs:
                Calories & Energy:
                <info>

                Macronutrients:
                <info>

                Micronutrients:
                <info>

                Other Components:
                <info>

                Health Benefits:
                <info>

                Precautions:
                <info>

                Do NOT include markdown (** or #). Output plain text only.
              `,
            },
            {
              role: "user",
              content: `Give a detailed and structured nutrition analysis for: ${foodItem}`,
            },
          ],
          max_tokens: 1200,
          temperature: 0.7,
        },
        {
          headers: {
            Authorization: `Bearer ${process.env.REACT_APP_OPENROUTER_API_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );

      setNutritionData(response.data?.choices?.[0]?.message?.content || "");
    } catch (error) {
      console.error("Error fetching nutrition data:", error);
      setErrorMsg("Failed to fetch nutrition info.");
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------
  // Combined Image → Food → Nutrition
  // --------------------------------
  const handleImageNutrition = async () => {
    setLoading(true);

    const detectedFood = await detectFoodFromImage();
    if (detectedFood) {
      setQuery(detectedFood); // populate input field
      await handleSearch(detectedFood);
    }
    setLoading(false);
  };

  // Format nutrition text into headings
  const formatNutritionOutput = (text) => {
    if (!text) return null;

    const lines = text.split("\n");
    const elements = [];

    lines.forEach((line, i) => {
      if (line.match(/^[A-Za-z\s&]+:$/)) {
        elements.push(
          <h3 key={i} className="nutrition-section-heading">
            {line.replace(":", "").trim()}
          </h3>
        );
      } else if (line.trim()) {
        elements.push(
          <p key={i} className="nutrition-section-content">
            {line.trim()}
          </p>
        );
      }
    });

    return elements;
  };

  return (
    <div className="nutrition-container">
      <h2 className="nutrition-title">Nutrition Lookup</h2>

      {/* TEXT SEARCH */}
      <div className="search-container">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter food item (e.g., Apple, Banana, Paneer)"
          className="search-input"
        />

        <button
          onClick={() => handleSearch()}
          className="search-button"
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Search"}
        </button>
      </div>

      {/* IMAGE UPLOAD */}
      <div className="image-upload-container">
        <input type="file" accept="image/*" onChange={handleImageChange} />

        {imagePreview && (
          <img src={imagePreview} alt="Preview" className="image-preview" />
        )}

        <button
          onClick={handleImageNutrition}
          className="search-button"
          disabled={loading || !imageFile}
        >
          {loading ? "Analyzing Image..." : "Analyze Image"}
        </button>
      </div>

      {errorMsg && <p className="error-message">{errorMsg}</p>}

      {nutritionData && (
        <div className="nutrition-report">
          {formatNutritionOutput(nutritionData)}
        </div>
      )}
    </div>
  );
};

export default NutritionInfo;
