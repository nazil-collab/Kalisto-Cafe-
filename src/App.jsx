import { AppProvider } from './context/AppContext'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

// Lightweight routing: the main site is one page (Home) whose navbar scrolls to
// each section. /about, /menu and /contact also work as standalone pages if the
// host serves index.html for those paths. Anything else that ends in /404 shows NotFound.
const routes = { about: About, menu: Services, contact: Contact, 404: NotFound }

function pickPage() {
  const last = window.location.pathname.replace(/\/+$/, '').split('/').pop()
  return routes[last] || Home
}

export default function App() {
  const Page = pickPage()
  return (
    <AppProvider>
      <Page />
    </AppProvider>
  )
}
