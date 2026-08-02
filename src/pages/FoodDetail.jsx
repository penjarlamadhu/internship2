import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import menuData from '../data/menuData'
import getMenuItemById from '../utils/getMenuItemById'
import { SavedRecipeContext } from '../context/SavedRecipeContext'
import { resolveImage } from '../utils/images'

export default function FoodDetail() {
  const { id } = useParams()
  const item = getMenuItemById(menuData, id)
  const { addRecipe } = useContext(SavedRecipeContext)

  if (!item) return <div>Not found</div>

  const imgUrl = item.image ? resolveImage(item.image) : null

  return (
    <div style={{ maxWidth: 720, margin: '12px auto' }}>
      {imgUrl && (
        <div style={{ height: 320, borderRadius: 12, overflow: 'hidden', marginBottom: 12 }}>
          <img
            src={imgUrl}
            alt={item.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              const alt = `/image/${item.image}`
              if (e.currentTarget.src !== alt) e.currentTarget.src = alt
            }}
          />
        </div>
      )}
      <h2>{item.name}</h2>
      <p>{item.description}</p>
      <p>Price: ${item.price}</p>
      <button onClick={() => addRecipe(item)}>Save Recipe</button>
    </div>
  )
}
