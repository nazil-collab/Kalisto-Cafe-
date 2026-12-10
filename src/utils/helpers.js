export const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const scrollToId = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
}

export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

export const rupees = (n) => `₹${n}`
