import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import { getMealDetails } from '../services/mealdb'
import './RecipieDetails.css'

export default function RecipieDetails() {
  const { id } = useParams()
  const [meal, setMeal] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchMealDetails() {
      try {
        setLoading(true)
        setError('')
        const data = await getMealDetails(id)
        if (data.meals && data.meals.length > 0) {
          setMeal(data.meals[0])
        } else {
          setError('Recipe not found')
        }
      } catch (err) {
        setError('Failed to load recipe details')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchMealDetails()
    }
  }, [id])

  // Extract ingredients and measures from meal object
  function getIngredients(meal) {
    const ingredients = []
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`]
      const measure = meal[`strMeasure${i}`]
      if (ingredient && ingredient.trim()) {
        ingredients.push({ ingredient, measure: measure || '' })
      }
    }
    return ingredients
  }

  if (loading) {
    return (
      <div className="recipe-details-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading recipe...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="recipe-details-page">
        <div className="error-container">
          <p className="error-message">{error}</p>
          <Link to="/recipes" className="back-btn">← Back to Recipes</Link>
        </div>
      </div>
    )
  }

  if (!meal) return null

  const ingredients = getIngredients(meal)

  return (
    <div className="recipe-details-page">
      <Link to="/recipes" className="back-btn">← Back to Recipes</Link>
      
      <div className="recipe-header">
        <div className="recipe-image-container">
          <img src={meal.strMealThumb} alt={meal.strMeal} className="recipe-main-image" />
        </div>
        <div className="recipe-info">
          <span className="recipe-category-badge">{meal.strCategory}</span>
          <h1 className="recipe-title">{meal.strMeal}</h1>
          <div className="recipe-meta">
            <span className="meta-item">🌍 {meal.strArea}</span>
            {meal.strTags && <span className="meta-item">🏷️ {meal.strTags}</span>}
          </div>
          {meal.strYoutube && (
            <a 
              href={meal.strYoutube} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="youtube-btn"
            >
              ▶️ Watch Video Tutorial
            </a>
          )}
        </div>
      </div>

      <div className="recipe-content">
        <div className="ingredients-section">
          <h2>🥘 Ingredients</h2>
          <ul className="ingredients-list">
            {ingredients.map((item, index) => (
              <li key={index} className="ingredient-item">
                <span className="ingredient-measure">{item.measure}</span>
                <span className="ingredient-name">{item.ingredient}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="instructions-section">
          <h2>📝 Instructions</h2>
          <div className="instructions-text">
            {meal.strInstructions.split('\n').map((paragraph, index) => (
              paragraph.trim() && <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>

      {meal.strSource && (
        <div className="source-section">
          <a href={meal.strSource} target="_blank" rel="noopener noreferrer" className="source-link">
            📖 View Original Source
          </a>
        </div>
      )}
    </div>
  )
}
