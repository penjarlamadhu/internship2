import React from 'react'

export default function AnimatedBackground() {
  return (
    <div className="bg-3d" aria-hidden>
      {/* Aurora gradient layers */}
      <div className="bg-layer layer-1" />
      <div className="bg-layer layer-2" />
      <div className="bg-layer layer-3" />

      {/* Morphing gradient blobs */}
      <div className="bg-blobs">
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
      </div>

      {/* Rising light particles */}
      <div className="bg-particles">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} style={{ '--i': i }} />
        ))}
      </div>

      {/* Floating food emojis */}
      <div className="bg-food">
        <span style={{ '--x': '6%', '--d': 0 }}>🍕</span>
        <span style={{ '--x': '22%', '--d': 2 }}>🍔</span>
        <span style={{ '--x': '38%', '--d': 4 }}>🍝</span>
        <span style={{ '--x': '55%', '--d': 1 }}>🥗</span>
        <span style={{ '--x': '72%', '--d': 3 }}>🍰</span>
        <span style={{ '--x': '88%', '--d': 5 }}>🍜</span>
      </div>

      {/* Shooting stars */}
      <span className="shooting-star" />
      <span className="shooting-star star-2" />
    </div>
  )
}

