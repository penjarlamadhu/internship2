export default function filterMenuItems(items, { query = '', category = '' } = {}) {
  const q = (query || '').toLowerCase().trim()
  return items.filter((it) => {
    if (q && !it.name.toLowerCase().includes(q) && !it.description.toLowerCase().includes(q)) return false
    if (category && it.category !== category) return false
    return true
  })
}
