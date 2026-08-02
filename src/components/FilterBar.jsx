import React from 'react'

export default function FilterBar({ query, setQuery, category, setCategory }) {
  return (
    <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
      <input placeholder="Search..." value={query} onChange={(e) => setQuery(e.target.value)} />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All</option>
        <option value="Pizza">Pizza</option>
        <option value="Salad">Salad</option>
        <option value="Noodles">Noodles</option>
        <option value="Pasta">Pasta</option>
        <option value="Burgers">Burgers</option>
        <option value="Breakfast">Breakfast</option>
        <option value="Dessert">Dessert</option>
        <option value="Main Course">Main Course</option>
      </select>
    </div>
  )
}
