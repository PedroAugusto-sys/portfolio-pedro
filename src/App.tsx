import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import { Loader } from '@react-three/drei'
import Navigation from './components/UI/Navigation'
import LoadingScreen from './components/UI/LoadingScreen'
import GoogleAnalytics from './components/Analytics/GoogleAnalytics'
import TagManager from './components/Analytics/TagManager'
import GlobalBackground3D from './components/ThreeJS/GlobalBackground3D'
import { generateStructuredData } from './utils/seo'
import { LanguageProvider } from './contexts/LanguageContext'

const Hero = lazy(() => import('./components/Sections/HeroNew'))
const About = lazy(() => import('./components/Sections/About'))
const Projects = lazy(() => import('./components/Sections/ProjectsNew'))
const Achievements = lazy(() => import('./components/Sections/AchievementsNew'))
const Contact = lazy(() => import('./components/Sections/Contact'))

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const structuredData = generateStructuredData({
      name: 'Pedro Augusto Santos Andrade',
      description: 'Engenheiro de Software - Desenvolvedor Full Stack e Analista de QA. Especializado em automação de testes, qualidade de software e desenvolvimento com React, TypeScript, Java e Python.',
      url: import.meta.env.VITE_SITE_URL || window.location.origin,
    })

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(structuredData)
    document.head.appendChild(script)

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script)
      }
    }
  }, [])

  return (
    <LanguageProvider>
      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <GoogleAnalytics />
        <TagManager />
        {isLoading ? (
          <LoadingScreen onLoaded={() => setIsLoading(false)} />
        ) : (
          <div className="min-h-screen bg-black text-white relative">
            <GlobalBackground3D />
            <Navigation />
            <main className="relative z-10 overflow-visible">
              <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Carregando...</div>}>
                <Hero />
                <About />
                <Projects />
                <Achievements />
                <Contact />
              </Suspense>
            </main>
            <Loader />
          </div>
        )}
      </Router>
    </LanguageProvider>
  )
}

export default App
