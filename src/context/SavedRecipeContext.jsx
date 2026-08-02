import React, { createContext, useState, useEffect } from 'react'
import { getSavedRecipes, setSavedRecipes } from '../utils/storage'

export const SavedRecipeContext = createContext()

export function SavedRecipeProvider({ children }) {
  const [saved, setSaved] = useState(getSavedRecipes())

  useEffect(() => {
    setSavedRecipes(saved)
  }, [saved])

  function addRecipe(item) {
    if (!saved.find((r) => r.id === item.id)) setSaved((s) => [item, ...s])
  }

  function removeRecipe(id) {
    setSaved((s) => s.filter((r) => r.id !== id))
  }

  return (
    <SavedRecipeContext.Provider value={{ saved, addRecipe, removeRecipe }}>
      {children}
    </SavedRecipeContext.Provider>
  )
}
