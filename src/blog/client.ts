import '../fonts'
import '../index.css'

// Blog pages are static HTML. This toggle is their only script.
document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark')
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  } catch {
    // Storage can be blocked; the toggle still works for this visit.
  }
})
