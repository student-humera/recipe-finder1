import React from 'react'

function MealCard({ meal, isFavorite, onToggleFavorite }) {
  return (
    <div className='border rounded-2xl bg-white p-4 shadow'>
      <img src={meal.strMealThumb}
        alt={meal.strMeal}
        width='200'
        className='h-90 rounded-xl object-cover auto-fit w-full'
      />

      <h3 className='font-bold text-slate-600 text-xl'>{meal.strMeal}</h3>
      <p className='rounded-full font-medium text-sm px-3 py-1 text-slate-800'>Cuisine: {meal.strCategory} · {meal.strArea}</p>

      <button onClick={onToggleFavorite}
        className={`rounded-lg px-5 py-2.5 font-medium
          ${isFavorite
            ? "bg-orange-600 text-white shadow-md hover:bg-orange-700"
            : "border border-orange-300 bg-white text-orange-700 hover:bg-orange-100"
          }`}>
        {isFavorite
          ? "Saved"
          : "Save"}
      </button>
    </div>
  )
}

export default MealCard;