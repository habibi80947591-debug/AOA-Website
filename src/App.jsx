import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import { LanguageProvider } from './i18n'
import { ThemeProvider } from './theme'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [pathname])
  return null
}
function PageTransition({ children }) {
  return <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .25 }}>{children}</motion.div>
}
export default function App() {
  return <ThemeProvider><LanguageProvider><ScrollToTop/><Navbar/><AnimatePresence mode="wait"><Routes><Route path="/" element={<PageTransition><Home/></PageTransition>}/><Route path="/about" element={<PageTransition><About/></PageTransition>}/><Route path="*" element={<PageTransition><Home/></PageTransition>}/></Routes></AnimatePresence><Footer/></LanguageProvider></ThemeProvider>
}
