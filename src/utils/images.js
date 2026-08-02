// Dynamically import all images from the assets/images folder (Vite)
const modules = import.meta.glob('../assets/images/*.{png,jpg,jpeg,webp,avif}', { eager: true })

const images = {}
for (const path in modules) {
  const parts = path.split('/')
  const name = parts[parts.length - 1]
  // module default is the resolved URL for asset
  images[name] = modules[path].default || modules[path]
}

// resolveImage(name): first try bundled images, then fall back to /image/<name>
export function resolveImage(name) {
  if (!name) return null
  if (images[name]) return images[name]
  // fallback to project-root image folder which Vite will serve at /image/
  return `/image/${encodeURIComponent(name)}`
}

export default images
