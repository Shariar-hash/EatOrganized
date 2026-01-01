import { Routes, Route } from 'react-router'
import Navbar from './components/Navbar'
import Recipies from './pages/Recipies'
import RecipieDetails from './pages/RecipieDetails'
import Home from './pages/Home'
import MealPlanner from './pages/MealPlanner'
import Login from './components/Login'

import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/recipes' element={<Recipies />} />
          <Route path='/recipie/:id' element={<RecipieDetails />} />
          <Route path='/meal-planner' element={<MealPlanner />} />
          <Route path='/login' element={<Login />} />
        </Routes>
      </main>
    </>
  )
}

export default App
