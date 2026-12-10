import { useEffect } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import Loader from '../common/Loader'
import { useApp } from '../../context/AppContext'

export default function Layout({ children, intro = true }) {
  const { introPhase, setIntroPhase } = useApp()
  useEffect(() => { if (!intro) setIntroPhase('done') }, [intro])
  return (
    <div className={`app app--${introPhase}`}>
      {intro && <Loader />}
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
    </div>
  )
}
