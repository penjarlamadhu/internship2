import React, { useState } from 'react'
import menuData from '../data/menuData'
import filterMenuItems from '../utils/filterMenuItems'
import FoodCard from '../components/FoodCard'
import FilterBar from '../components/FilterBar'

export default function Menu() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')

  const items = filterMenuItems(menuData, { query, category })

  return (
    <div className="container">
      <h2>Menu</h2>
      <FilterBar query={query} setQuery={setQuery} category={category} setCategory={setCategory} />
      <div className="grid">
        {items.map((it) => (
          <FoodCard key={it.id} item={it} />
        ))}
      </div>
    </div>
  )
}
