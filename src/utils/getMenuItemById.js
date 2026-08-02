export default function getMenuItemById(items, id) {
  return items.find((i) => String(i.id) === String(id))
}
