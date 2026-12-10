import { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  // 'loading' -> logo spins in the middle, 'flying' -> logo travels to the navbar, 'done'
  const [introPhase, setIntroPhase] = useState('loading')
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <AppContext.Provider value={{ introPhase, setIntroPhase, menuOpen, setMenuOpen }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
