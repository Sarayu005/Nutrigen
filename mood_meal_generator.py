# mood_meal_generator.py
from nltk.sentiment import SentimentIntensityAnalyzer

# Simple meal database mapped to mood categories
MOOD_MEALS = {
    "positive": [
        "Quinoa Salad with Fresh Veggies",
        "Smoothie Bowl with Fruits & Nuts",
        "Grilled Tofu with Stir-fried Vegetables",
        "Avocado Toast with Poached Egg"
    ],
    "neutral": [
        "Veggie Sandwich with Whole Wheat Bread",
        "Oatmeal with Banana and Honey",
        "Lentil Soup with Brown Bread",
        "Rice Bowl with Steamed Vegetables"
    ],
    "negative": [
        "Comforting Mac & Cheese",
        "Warm Vegetable Soup with Garlic Bread",
        "Baked Sweet Potato Fries",
        "Chocolate Banana Smoothie"
    ]
}

def analyze_mood(text):
    """Analyze mood text and return a sentiment label."""
    sia = SentimentIntensityAnalyzer()
    score = sia.polarity_scores(text)
    compound = score['compound']
    if compound >= 0.05:
        return "positive"
    elif compound <= -0.05:
        return "negative"
    else:
        return "neutral"

def suggest_meal_for_mood(user_text):
    """Generate a meal suggestion based on mood."""
    mood = analyze_mood(user_text)
    import random
    meal = random.choice(MOOD_MEALS[mood])
    return {
        "mood": mood,
        "suggested_meal": meal
    }

# Test locally (optional)
if __name__ == "__main__":
    user_input = input("How are you feeling today? ")
    print(suggest_meal_for_mood(user_input))
# mood_meal_generator.py
from nltk.sentiment import SentimentIntensityAnalyzer

# Simple meal database mapped to mood categories
MOOD_MEALS = {
    "positive": [
        "Quinoa Salad with Fresh Veggies",
        "Smoothie Bowl with Fruits & Nuts",
        "Grilled Tofu with Stir-fried Vegetables",
        "Avocado Toast with Poached Egg"
    ],
    "neutral": [
        "Veggie Sandwich with Whole Wheat Bread",
        "Oatmeal with Banana and Honey",
        "Lentil Soup with Brown Bread",
        "Rice Bowl with Steamed Vegetables"
    ],
    "negative": [
        "Comforting Mac & Cheese",
        "Warm Vegetable Soup with Garlic Bread",
        "Baked Sweet Potato Fries",
        "Chocolate Banana Smoothie"
    ]
}

def analyze_mood(text):
    """Analyze mood text and return a sentiment label."""
    sia = SentimentIntensityAnalyzer()
    score = sia.polarity_scores(text)
    compound = score['compound']
    if compound >= 0.05:
        return "positive"
    elif compound <= -0.05:
        return "negative"
    else:
        return "neutral"

def suggest_meal_for_mood(user_text):
    """Generate a meal suggestion based on mood."""
    mood = analyze_mood(user_text)
    import random
    meal = random.choice(MOOD_MEALS[mood])
    return {
        "mood": mood,
        "suggested_meal": meal
    }

# Test locally (optional)
if __name__ == "__main__":
    user_input = input("How are you feeling today? ")
    print(suggest_meal_for_mood(user_input))
