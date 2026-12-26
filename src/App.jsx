import React from 'react'
import { useState, useEffect } from "react";
import axios from "axios";
import MealCard from "./components/MealCard";

function App() {
  const [meals, setMeals] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [search, setSearch] = useState("")
  const [favorites, setFavorites] = useState([])
  const [showFavs, setShowFavs] = useState(false)

  const fetchMeal = async () => {
    try {
      setError("")

     const response = await axios.get("https://www.themealdb.com/api/json/v1/1/search.php?f=a")
    //  const response = await axios.get("https://api.freeapi.app/api/v1/public/meals?page=1&limit=20")
      setMeals(response.data.meals || [])
    //setMeals(response.data.data.data)  
    }
    catch (err) {
      console.log("Error:" , err.message)
      console.log("Error code:", err.code)

      setError("Failed to load recipes. Please try again.")
    }
    finally {
      setIsLoading(false)
    }
  }
  //fav
  const toggleFav = (id) => {
    setFavorites((prevFavorites) =>
      prevFavorites.includes(id)
        ? prevFavorites.filter((favId) => favId !== id)
        : [...prevFavorites, id]
    )
  }

  useEffect(() => {

    fetchMeal()
    // console.log(meals)
    // console.log(favorites)
  }, [])

  const filteredMeals = meals.filter((meal) => {
    const matchSearch =
      meal.strMeal.toLowerCase().includes(search.toLowerCase())

    const matchFavs = !showFavs || favorites.includes(meal.idMeal);
    return matchSearch && matchFavs
  })

  return (
    <div className='text-center min-h-screen bg-amber-100 px-5 py-10 '>
      <div className='mx-auto mb-8 flex max-w-7xl w-full justify-center gap-4 '>
        <h1 className='text-4xl font-extrabold text-orange-700 text-center justify-center'>Recipe Finder</h1>
        <div className='rounded-full bg-orange-100 px-4 py-2 font-semibold text-orange-700 shadow-sm'>
          <p>Favorites: {favorites.length}</p>
        </div>
      </div>

      <button onClick={() =>
        setShowFavs(!showFavs)}
        className='mb-6 rounded-lg bg-orange-600 px-4 py-2 text-white'>
        {showFavs ? "Show All Recipes" : "Show Favorites"}
      </button>

      <div className='mx-auto mb-8 max-w-7xl'>
        <input
          type='text'
          placeholder='Search recipes by name...'
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)}
          className='text-black font-semibold w-full rounded-2xl border border-orange-200 bg-white px-5 py-4 outline-none placeholder:text-gray-700 focus:border-orange-400 focus:ring-orange-100'
        />
      </div>

      {isLoading ? (
        <p className="text-xl font-semibold">Loading recipes...</p>
      ) : error ? (
        <p className="text-red-600 font-semibold">{error}</p>
      ) : filteredMeals.length === 0 ? (
        <p className="py-10 text-lg font-semibold text-red-800">
          No recipes match your search.
        </p>
      ) : (
        <div className='mx-auto grid max-w-7xl gap-7 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'>
          {filteredMeals.map((meal) => (
            <MealCard
              key={meal.idMeal}
              meal={meal}
              isFavorite={favorites.includes(meal.idMeal)}
              onToggleFavorite={() => toggleFav(meal.idMeal)}
            />
          ))}
        </div>
      )}
    </div>

  )
}
export default App;