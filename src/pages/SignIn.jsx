import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useContext(AuthContext)
  const nav = useNavigate()

  async function handle(e) {
    e.preventDefault()
    const ok = await login({ email, password })
    if (ok) nav('/menu')
    else alert('Invalid')
  }

  return (
    <form onSubmit={handle} style={{ maxWidth: 420, margin: '24px auto' }}>
      <h3>Sign In</h3>
      <div>
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <div>
        <button type="submit">Sign In</button>
      </div>
    </form>
  )
}
