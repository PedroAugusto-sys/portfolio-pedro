import { useEffect, useRef, useState } from 'react'
import { trackSectionView } from '../../utils/analytics'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useLanguage } from '../../contexts/LanguageContext'
import gsap from 'gsap'

const HeroNew = () => {
  const heroRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLDivElement>(null)
  const roleRef = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLImageElement>(null)
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const testLineRef = useRef<HTMLDivElement>(null)
  const { scrollTo } = useSmoothScroll()
  const { t } = useLanguage()
  const prefersReducedMotion = usePrefersReducedMotion()
  
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [testRunning, setTestRunning] = useState(false)
  const [testText, setTestText] = useState('')
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })

  const roles = [
    t('hero.role2'), // QA Analyst
    t('hero.role1'), // Full Stack Developer
    'QA Automation',
    'SDET',
    t('hero.role3'), // Software Engineer
  ]

  // Cycling roles animation
  useEffect(() => {
    if (prefersReducedMotion) return
    
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [roles.length, prefersReducedMotion])

  // Cursor follower (desktop only, respects reduced motion)
  useEffect(() => {
    if (prefersReducedMotion || window.innerWidth < 768) return

    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      setCursorPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }

    const heroElement = heroRef.current
    if (heroElement) {
      heroElement.addEventListener('mousemove', handleMouseMove)
    }

    return () => {
      if (heroElement) {
        heroElement.removeEventListener('mousemove', handleMouseMove)
      }
    }
  }, [prefersReducedMotion])

  // "Test run" terminal animation
  useEffect(() => {
    trackSectionView('hero')

    if (prefersReducedMotion) {
      setTestText('✓ All tests passed')
      return
    }

    const timeout = setTimeout(() => {
      setTestRunning(true)
      const testSequence = [
        'Running test suite...',
        '✓ Portfolio loaded',
        '✓ Design system validated',
        '✓ Performance optimized',
        '✓ All tests passed',
      ]

      let index = 0
      const typeTest = () => {
        if (index < testSequence.length) {
          setTestText(testSequence[index])
          index++
          setTimeout(typeTest, 600)
        } else {
          setTestRunning(false)
        }
      }

      typeTest()
    }, 1000)

    return () => clearTimeout(timeout)
  }, [prefersReducedMotion])

  // Scroll-driven photo reveal
  useEffect(() => {
    if (!photoRef.current || prefersReducedMotion) return

    gsap.fromTo(
      photoRef.current,
      { opacity: 0, scale: 0.8, y: 50 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: photoRef.current,
          start: 'top 80%',
          once: true,
        },
      }
    )
  }, [prefersReducedMotion])

  // Initial animations
  useEffect(() => {
    if (prefersReducedMotion) return

    gsap.fromTo(
      nameRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power3.out' }
    )

    gsap.fromTo(
      roleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, delay: 0.5, ease: 'power3.out' }
    )
  }, [prefersReducedMotion])

  const scrollToSection = (sectionId: string) => {
    scrollTo(sectionId, { duration: 1.0, offset: -80 })
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Cursor follower dot (desktop only, reduced motion) */}
      {!prefersReducedMotion && (
        <div
          ref={cursorDotRef}
          className="hidden md:block absolute w-2 h-2 bg-blue-500/30 rounded-full pointer-events-none transition-transform duration-200 ease-out blur-sm"
          style={{
            left: `${cursorPos.x}px`,
            top: `${cursorPos.y}px`,
            transform: 'translate(-50%, -50%)',
          }}
        />
      )}

      {/* Grid pattern background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Kinetic Typography */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Test line terminal */}
            <div
              ref={testLineRef}
              className="inline-block px-3 py-1.5 rounded-md bg-green-500/10 border border-green-500/20 font-mono text-xs text-green-400"
            >
              {testRunning && (
                <span className="inline-block w-1.5 h-3 bg-green-500 animate-pulse mr-1" />
              )}
              {testText || '...'} 
            </div>

            {/* Large kinetic name */}
            <div ref={nameRef} className="space-y-2">
              <h1
                className="text-6xl sm:text-7xl lg:text-8xl font-bold text-white leading-none tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Pedro
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-400 to-white bg-[length:200%_auto] animate-[shimmer_3s_linear_infinite]">
                  Augusto
                </span>
              </h1>
            </div>

            {/* Cycling role */}
            <div ref={roleRef} className="relative h-16 sm:h-20 overflow-hidden">
              {roles.map((role, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 flex items-center justify-center lg:justify-start transition-all duration-500 ${
                    index === currentRoleIndex
                      ? 'opacity-100 translate-y-0'
                      : index < currentRoleIndex
                      ? 'opacity-0 -translate-y-full'
                      : 'opacity-0 translate-y-full'
                  }`}
                >
                  <span className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white/80">
                    {role}
                  </span>
                </div>
              ))}
            </div>

            {/* Description */}
            <p
              className="text-base sm:text-lg text-white/60 max-w-lg mx-auto lg:mx-0"
              style={{ lineHeight: '1.6' }}
            >
              {t('hero.description')}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-6 py-3 bg-white text-black rounded-lg font-medium hover:bg-white/90 transition-colors"
              >
                {t('hero.cta.projects')}
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3 border border-white/20 text-white rounded-lg font-medium hover:border-white/40 hover:bg-white/5 transition-all"
              >
                {t('hero.cta.contact')}
              </button>
            </div>
          </div>

          {/* Right: Photo with scroll reveal */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              <img
                ref={photoRef}
                src="/images/face.webp"
                alt="Pedro Augusto"
                className="w-full h-full object-cover rounded-2xl border border-white/10"
              />
              {/* Accent border */}
              <div className="absolute -inset-1 bg-gradient-to-br from-blue-500/20 to-transparent rounded-2xl -z-10 blur-xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white/50"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>

      <style>{`
        @keyframes shimmer {
          to {
            background-position: 200% center;
          }
        }
      `}</style>
    </section>
  )
}

export default HeroNew
