import React from 'react'
import { Link } from 'react-router-dom'
import { resolveImage } from '../utils/images'

export default function FoodCard({ item }) {
  const imgUrl = item.image ? resolveImage(item.image) : null
  return (
    <div className="card">
      {imgUrl ? (
        <div style={{ height: 140, borderRadius: 8, overflow: 'hidden', marginBottom: 8 }}>
          <img
            src={imgUrl}
            alt={item.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            onError={(e) => {
              // try fallback unencoded path if encoded failed
              const alt = `/image/${item.image}`
              if (e.currentTarget.src !== alt) e.currentTarget.src = alt
            }}
          />
        </div>
      ) : (
        <div style={{ height: 140, borderRadius: 8, marginBottom: 8, background: 'linear-gradient(135deg,#111827,#0f172a)' }} />
      )}
      <h4>{item.name}</h4>
      <p style={{ margin: '6px 0', color: 'var(--muted)' }}>{item.description}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong>${item.price}</strong>
        <Link to={`/food/${item.id}`}>Open</Link>
      </div>
    </div>
  )
}
