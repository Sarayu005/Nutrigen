import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import NutritionInfo from "./pages/NutritionInfo";
import MealPlanPage from "./pages/MealPlanPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
//import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import RecipeGen from "./pages/RecipeGen";
import MoodMealPage from "./pages/MoodMealGenerator";
function App() {
  const token = localStorage.getItem("token"); // Check if user is logged in

  return (
    <Router>
      <Routes>
        {/* Default route: redirect to login if not logged in */}
        <Route path="/" element={token ? <Navigate to="/home" /> : <Navigate to="/login" />} />

        {/* Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Home */}
        <Route path="/home" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />

        {/* Dashboard */}
        {/*<Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

        {/* Nutrition and MealPlan pages */}
        <Route path="/nutrition" element={
          <ProtectedRoute>
            <NutritionInfo />
          </ProtectedRoute>
        } />
        <Route path="/mealplan" element={
          <ProtectedRoute>
            <MealPlanPage />
          </ProtectedRoute>
        } />
        <Route
          path="/mood-meal"
          element={
            <ProtectedRoute>
              <MoodMealPage />
            </ProtectedRoute>
          }
        />
        <Route path="/recipe-gen" element={<RecipeGen />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
