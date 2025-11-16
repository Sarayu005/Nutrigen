
import React, { useState } from 'react';
import axios from 'axios';
import './MealPlanPage.css';

const MealPlanPage = () => {
  const [preferences, setPreferences] = useState({
    dietaryRestrictions: '',
    allergies: '',
    healthConditions: '',
    activityLevel: '',
    calorieGoal: '',
    age: '',
    budget: '',
  });
  const [mealPlan, setMealPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerateMealPlan = async () => {
    setLoading(true);
    setMealPlan(null);

    try {
      const prompt = `
Generate a personalized weekly meal plan for a person with the following preferences:
Dietary Restrictions: ${preferences.dietaryRestrictions || 'none'}
Allergies: ${preferences.allergies || 'none'}
Health Conditions: ${preferences.healthConditions || 'none'}
Activity Level: ${preferences.activityLevel || 'moderate'}
Calorie Goal: ${preferences.calorieGoal || '2000'}
Age: ${preferences.age || '30'}
Budget: ${preferences.budget || 'medium'}

Format the meal plan clearly with headings for each day, meal times, and bullet points for meals.
      `;

      const response = await axios.post(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          model: 'deepseek/deepseek-v3.2-exp',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 1200,
          temperature: 0.7,
        },
        {
          headers: {
            'Authorization': `Bearer ${process.env.REACT_APP_OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const deepSeekOutput = response.data.choices[0].message.content;
      setMealPlan(deepSeekOutput);
    } catch (error) {
      console.error('Error generating meal plan:', error);
      setMealPlan('Failed to generate meal plan. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Format meal plan into daily cards
 const formatMealPlan = (text) => {
    if (!text) return null;

    const lines = text.split('\n');
    const elements = [];

    lines.forEach((line, i) => {
      if (line.startsWith('### ')) {
        elements.push(
          <h2 key={i} className="main-heading">
            {line.replace('### ', '')}
          </h2>
        );
      } else if (line.startsWith('#### ')) {
        elements.push(
          <h3 key={i} className="sub-heading">
            {line.replace('#### ', '')}
          </h3>
        );
      } else if (line.startsWith('**') && line.endsWith('**')) {
        elements.push(
          <strong key={i} className="bold-text">
            {line.replace(/\*\*/g, '')}
          </strong>
        );
      } else if (line.startsWith('* ') || line.startsWith('- ')) {
        elements.push(
          <li key={i} className="list-item">
            {line.replace(/^[*-]\s*/, '')}
          </li>
        );
      } else if (line.trim() === '---') {
        elements.push(<hr key={i} className="divider" />);
      } else if (line.trim()) {
        elements.push(
          <p key={i} className="paragraph">
            {line}
          </p>
        );
      }
    });

    return elements;
  };

  return (
    <div className="meal-plan-container">
      <h2 className="page-title">Generate Meal Plan</h2>
      <div className="preferences-form">
        <input
          type="text"
          placeholder="Dietary Restrictions"
          value={preferences.dietaryRestrictions}
          onChange={(e) =>
            setPreferences({ ...preferences, dietaryRestrictions: e.target.value })
          }
          className="form-input"
        />
        <input
          type="text"
          placeholder="Allergies"
          value={preferences.allergies}
          onChange={(e) =>
            setPreferences({ ...preferences, allergies: e.target.value })
          }
          className="form-input"
        />
        <input
          type="text"
          placeholder="Health Conditions"
          value={preferences.healthConditions}
          onChange={(e) =>
            setPreferences({ ...preferences, healthConditions: e.target.value })
          }
          className="form-input"
        />
        <input
          type="text"
          placeholder="Activity Level"
          value={preferences.activityLevel}
          onChange={(e) =>
            setPreferences({ ...preferences, activityLevel: e.target.value })
          }
          className="form-input"
        />
        <input
          type="text"
          placeholder="Calorie Goal"
          value={preferences.calorieGoal}
          onChange={(e) =>
            setPreferences({ ...preferences, calorieGoal: e.target.value })
          }
          className="form-input"
        />
        <input
          type="number"
          placeholder="Age"
          value={preferences.age}
          onChange={(e) =>
            setPreferences({ ...preferences, age: e.target.value })
          }
          className="form-input"
        />
        <input
          type="text"
          placeholder="Budget (e.g., ₹2000/week)"
          value={preferences.budget}
          onChange={(e) =>
            setPreferences({ ...preferences, budget: e.target.value })
          }
          className="form-input"
        />

        <button onClick={handleGenerateMealPlan} className="generate-button">
          Generate Meal Plan
        </button>
      </div>

      {mealPlan && (
        <div className="meal-plan-results">
          <h3 className="results-title">Your Personalized Meal Plan</h3>
          <div className="meal-plan-content">{formatMealPlan(mealPlan)}</div>
        </div>
      )}
    </div>
  );
};

export default MealPlanPage;