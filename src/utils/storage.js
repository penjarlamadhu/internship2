const TOKEN_KEY = 'recipe_app_token'
const SAVED_KEY = 'recipe_app_saved'

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch (e) {
    return null
  }
}

export function setToken(token) {
  try {
    localStorage.setItem(TOKEN_KEY, token)
  } catch (e) {}
}

export function removeToken() {
  try {
    localStorage.removeItem(TOKEN_KEY)
  } catch (e) {}
}

export function getSavedRecipes() {
  try {
    const v = localStorage.getItem(SAVED_KEY)
    return v ? JSON.parse(v) : []
  } catch (e) {
    return []
  }
}

export function setSavedRecipes(list) {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(list || []))
  } catch (e) {}
}
