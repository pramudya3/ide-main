export const parseRoute = (hash = location.hash) => {
  const [name, id] = hash.replace(/^#\//, '').split('/')
  if (name === 'activity') return { name: 'activity', id }
  if (['home', 'progress', 'profil', 'onboarding'].includes(name)) return { name }
  return { name: 'home' }
}

export const navigate = (path) => {
  location.hash = path
}