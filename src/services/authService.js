const authService = {
  async login({ email, password }) {
    // mock API: accept any non-empty credentials
    await new Promise((r) => setTimeout(r, 300))
    if (email && password) {
      return {
        token: 'mock-token-12345',
        user: { id: 'u1', name: 'Demo User', email }
      }
    }
    return null
  }
}

export default authService
