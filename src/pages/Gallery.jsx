import React from 'react'
import allImages from '../data/allImages'
import { resolveImage } from '../utils/images'

export default function Gallery() {
  return (
    <div className="container">
      <h2>More Photos</h2>
      <div className="grid">
        {allImages.map((name) => {
          const src = resolveImage(name)
          return (
            <div key={name} className="card">
              <div style={{ height: 160, overflow: 'hidden', borderRadius: 8 }}>
                <img
                  src={src}
                  alt={name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => {
                    const alt = `/image/${name}`
                    if (e.currentTarget.src !== alt) e.currentTarget.src = alt
                  }}
                />
              </div>
              <div style={{ marginTop: 8, color: 'var(--muted)', fontSize: 13 }}>{name}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
