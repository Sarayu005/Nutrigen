import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import nutritionImage1 from './images/nutrition1.jpg';
import nutritionImage2 from './images/nutrition2.jpg';
import nutritionImage3 from './images/nutrition3.jpg';
import nutritionImage4 from './images/nutrition4.jpg';

const Home = () => {
    const handleLogout = () => {
        localStorage.removeItem("token");
        window.location.href = "/login";
    };

    return (
        <div className="home-container">
            <div className="content">
                <h1 className="title">NutriGen</h1>
                <p className="subtitle">Your Personal Nutrition and Meal Planning Assistant</p>
                <div className="buttons">
                    <Link to="/nutrition" className="btn nutrition-btn">Nutrition Lookup</Link>
                    <Link to="/mealplan" className="btn mealplan-btn">Meal Plan</Link>
                    <Link to="/recipe-gen" className="btn nutrition-btn">Generate Recipe</Link>
                    <Link to="/mood-meal">🧘 Mood-Based Meal</Link>

                    <button onClick={handleLogout} className="btn logout-btn">Logout</button>
                </div>
            </div>
            <div className="image-collage">
                <img src={nutritionImage1} alt="Nutrition 1" className="collage-image" />
                <img src={nutritionImage2} alt="Nutrition 2" className="collage-image" />
                <img src={nutritionImage3} alt="Nutrition 3" className="collage-image" />
                <img src={nutritionImage4} alt="Nutrition 4" className="collage-image" />
            </div>
        </div>
    );
};

export default Home;
