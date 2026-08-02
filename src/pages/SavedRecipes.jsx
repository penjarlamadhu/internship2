import React, { useContext } from 'react'
import { SavedRecipeContext } from '../context/SavedRecipeContext'
import SavedRecipeCard from '../components/SavedRecipeCard'

export default function SavedRecipes() {
  const { saved, removeRecipe } = useContext(SavedRecipeContext)

  return (
    <div className="container">
      <h2>Saved Recipes</h2>
      <div style={{ display: 'grid', gap: 8 }}>
        {saved.length === 0 && <div>No saved recipes</div>}
        {saved.map((s) => (
          <SavedRecipeCard key={s.id} item={s} onRemove={removeRecipe} />
        ))}
      </div>
    </div>
  )
}
