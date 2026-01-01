import React from "react";
import { Link } from "react-router";
import "./RecipeCard.css";

function RecipeCard({ meal }) {
  return (
    <div className="recipe-card">
      <div className="recipe-image-wrapper">
        <img src={meal.strMealThumb} alt={meal.strMeal} className="recipe-image" />
        <div className="recipe-category">{meal.strCategory || 'Recipe'}</div>
      </div>
      <div className="recipe-content">
        <h3 className="recipe-title">{meal.strMeal}</h3>
        <p className="recipe-area">{meal.strArea || 'International'}</p>
        <Link to={`/recipie/${meal.idMeal}`} className="view-recipe-btn">
          View Recipe
        </Link>
      </div>
    </div>
  );
}

export default RecipeCard;
