import React, { useEffect, useState } from "react";
import { getDefaultMeals, searchMeals } from "../services/mealdb";
import RecipeCard from "../components/RecipieCard";
import SearchBar from "../components/SearchBar";
import "./Recipies.css";

function Recipes() {
  const [meals, setMeals] = useState([]);       // store recipes
  const [query, setQuery] = useState("");       // store search input
  const [loading, setLoading] = useState(false); // loading state
  const [error, setError] = useState("");       // error state

  // ✅ 1) Load default meals when page loads
  useEffect(() => {
    async function loadDefaultMeals() {
      try {
        setLoading(true);
        setError("");

        const data = await getDefaultMeals();
        setMeals(data.meals || []);

      } catch (err) {
        setError("Something went wrong while fetching recipes.");
      } finally {
        setLoading(false);
      }
    }

    loadDefaultMeals();
  }, []);

  // ✅ 2) Search meals when user clicks search
  async function handleSearch() {
    if (!query.trim()) return;

    try {
      setLoading(true);
      setError("");

      const data = await searchMeals(query);
      setMeals(data.meals || []);

    } catch (err) {
      setError("Could not fetch search results.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="recipes-page">
      <h1>Recipes</h1>

      {/* ✅ Search bar */}
      <SearchBar value={query} onChange={setQuery} onSearch={handleSearch} />

      {/* ✅ Loading / Error */}
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {/* ✅ No results */}
      {!loading && meals.length === 0 && <p>No recipes found.</p>}

      {/* ✅ Results */}
      <div className="recipes-grid">
        {meals.map((meal) => (
          <RecipeCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </div>
  );
}

export default Recipes;
