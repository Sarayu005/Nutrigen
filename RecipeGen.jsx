import { useState } from "react";
import axios from "axios";

export default function RecipeGen() {
  const [file, setFile] = useState(null);
  const [recipe, setRecipe] = useState("");
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Please select an image!");
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://localhost:8000/generate_recipe_free", formData);
      setIngredients(res.data.ingredients_detected);
      setRecipe(res.data.recipe);
    } catch (err) {
      console.error(err);
      alert("Failed to generate recipe");
    }
    setLoading(false);
  };

  return (
    <div style={{ textAlign: "center", padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ color: "#6c63ff" }}>Recipe Generator from Image</h1>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0])}
        style={{ marginTop: "20px" }}
      />
      <br />
      <button
        onClick={handleUpload}
        style={{
          marginTop: "15px",
          padding: "12px 25px",
          backgroundColor: "#6c63ff",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        {loading ? "Generating..." : "Generate Recipe"}
      </button>

      {ingredients.length > 0 && (
        <p style={{ marginTop: "20px", fontWeight: "500" }}>
          Ingredients Detected: {ingredients.join(", ")}
        </p>
      )}

      {recipe && (
        <div style={{ marginTop: "20px", textAlign: "left", maxWidth: "600px", margin: "20px auto" }}>
          <h3>Generated Recipe:</h3>
          <pre style={{ whiteSpace: "pre-wrap" }}>{recipe}</pre>
        </div>
      )}
    </div>
  );
}
