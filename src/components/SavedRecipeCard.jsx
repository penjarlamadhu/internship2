import React from 'react'

export default function SavedRecipeCard({ item, onRemove }) {
  return (
    <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <h4>{item.name}</h4>
        <p style={{ margin: 0, color: 'var(--muted)' }}>{item.description}</p>
      </div>
      <div>
        <button onClick={() => onRemove(item.id)}>Remove</button>
      </div>
    </div>
  )
}
