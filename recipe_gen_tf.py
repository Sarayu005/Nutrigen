# backend/recipe_gen_tf.py
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import numpy as np
import io
from tensorflow.keras.applications.mobilenet_v2 import MobileNetV2, preprocess_input, decode_predictions

# Initialize FastAPI app
app = FastAPI()

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # or set your frontend URL
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load pre-trained MobileNet model (CPU-only)
model = MobileNetV2(weights="imagenet")

# Example recipe mapping (extend as needed)
recipe_dict = {
    "cheeseburger": "Burger: bun, patty, cheese, lettuce, ketchup.",
    "pizza": "Pizza: dough, tomato sauce, cheese, bake at 220°C for 12 min.",
    "hotdog": "Hotdog: sausage, bun, mustard, ketchup.",
    "spaghetti": "Spaghetti: pasta, tomato sauce, parmesan cheese.",
    "sushi": "Sushi: rice, nori, cucumber, avocado, roll tightly."
}

@app.post("/generate_recipe_tf")
async def generate_recipe(file: UploadFile = File(...)):
    try:
        # Read and preprocess image
        contents = await file.read()
        img = Image.open(io.BytesIO(contents)).convert("RGB")
        img = img.resize((224, 224))
        x = np.array(img)
        x = np.expand_dims(x, axis=0)
        x = preprocess_input(x)

        # Predict class
        preds = model.predict(x)
        decoded_class = decode_predictions(preds, top=1)[0][0][1]  # predicted class name

        # Generate recipe
        recipe = recipe_dict.get(decoded_class.lower(), f"Sorry, recipe for {decoded_class} not available yet.")

        return {"class": decoded_class, "recipe": recipe}

    except Exception as e:
        return {"error": str(e)}
