const BASE_URL = 'https://www.themealdb.com/api/json/v1/1'

async function request(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`)
  if (!response.ok) {
    throw new Error(`MealDB request failed with ${response.status}`)
  }

  return response.json()
}

export async function getDefaultMeals() {
  return request('/search.php?s=chicken')
}

export async function searchMeals(query) {
  const encoded = encodeURIComponent(query)
  return request(`/search.php?s=${encoded}`)
}

export async function getMealDetails(id) {
  return request(`/lookup.php?i=${id}`)
}
