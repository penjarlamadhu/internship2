import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function Header() {
  const { token, logout, user } = useContext(AuthContext)
  const nav = useNavigate()

  function handleLogout() {
    logout()
    nav('/signin')
  }

  return (
    <header style={{ padding: 12, borderBottom: '1px solid #ddd', display: 'flex', justifyContent: 'space-between' }}>
      <div>
        <Link to="/menu">Recipe App</Link>
      </div>
      <nav style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {token ? (
          <>
            <Link to="/menu">Menu</Link>
            <Link to="/gallery">More Photos</Link>
            <Link to="/saved">Saved</Link>
            <span>Hi, {user?.name || 'User'}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/signin">Sign In</Link>
        )}
      </nav>
    </header>
  )
}
