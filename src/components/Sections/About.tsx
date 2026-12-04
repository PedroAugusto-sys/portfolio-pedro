import { useEffect, useRef } from 'react'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { trackSectionView } from '../../utils/analytics'
import { useLanguage } from '../../contexts/LanguageContext'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const About = () => {
  const { t } = useLanguage()
  const { elementRef, hasIntersected } = useIntersectionObserver({ 
    threshold: 0.2,
    rootMargin: '200px',
    persist: true
  })
  const contentRef = useRef<HTMLDivElement>(null)
  const animationsCreatedRef = useRef(false)
  const skillsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (hasIntersected) {
      trackSectionView('about')
    }
  }, [hasIntersected])

  useEffect(() => {
    if (hasIntersected && contentRef.current && !animationsCreatedRef.current) {
      const elements = elementRef.current?.querySelectorAll('.animate-on-scroll') || []
      
      elements.forEach((el, index) => {
        gsap.set(el, { opacity: 0, y: 60, x: index % 2 === 0 ? -30 : 30 })
        gsap.to(el, {
          opacity: 1,
          y: 0,
          x: 0,
          duration: 0.6,
          delay: 0.1 + index * 0.08,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true,
          },
        })
      })

      const threeDElements = elementRef.current?.querySelectorAll('[class*="h-[600px]"], [class*="h-[700px]"], [class*="h-[800px]"], [class*="h-[900px]"], [class*="h-[1000px]"], [class*="h-[1100px]"]') || []
      threeDElements.forEach((el, index) => {
        gsap.set(el, { opacity: 0, scale: 0.85, rotationY: -20 })
        gsap.to(el, {
          opacity: 1,
          scale: 1,
          rotationY: 0,
          duration: 0.8,
          delay: 0.15 + index * 0.08,
          ease: 'elastic.out(1, 0.6)',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true,
          },
        })

        gsap.to(el, {
          y: -50,
          rotationY: 5,
          duration: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        })
      })

      animationsCreatedRef.current = true
    }
  }, [hasIntersected, elementRef])

  // Removed floating animations for professional appearance

  const skillsGroups = {
    'QA & Automação': ['Selenium', 'Playwright', 'Test Automation', 'CI/CD'],
    'Linguagens': ['Java', 'Python', 'C#', 'TypeScript', 'JavaScript'],
    'Frontend': ['React', 'Angular', 'HTML', 'SCSS', 'Tailwind CSS', 'Bootstrap', 'Three.js', 'GSAP'],
    'Backend': ['Spring Boot', 'Node.js', '.NET', 'FastAPI', 'JPA/Hibernate'],
    'Dados': ['MongoDB', 'PostgreSQL', 'Pandas', 'Big Data', 'Streamlit', 'DBeaver'],
    'DevOps': ['Docker', 'Git', 'GitHub', 'Vite', 'Swagger', 'Jira', 'VS Code'],
  }

  return (
    <section
      id="about"
      ref={elementRef}
      className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative">
        <div className="max-w-4xl mx-auto">
          <div ref={contentRef} className="space-y-8 relative z-10">
            <div className="animate-on-scroll">
              <h2 
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
                style={{ fontFamily: 'var(--font-display)', lineHeight: '1.1', letterSpacing: '-0.02em' }}
              >
                {t('about.title')} <span className="text-white/80">{t('about.title.highlight')}</span>
              </h2>
              <div className="h-0.5 w-16 bg-white/30" />
            </div>

            <div className="animate-on-scroll space-y-4 text-white/70 text-base sm:text-lg" style={{ lineHeight: '1.6', maxWidth: '65ch' }}>
              <p>
                {t('about.intro')} <strong className="text-white font-medium">{t('about.experience')}</strong> {t('about.company')}
              </p>
              <p>
                {t('about.skills.intro')} <strong className="text-white font-medium">{t('about.skills.list')}</strong> {t('about.skills.outro')}
              </p>
            </div>

            <div className="animate-on-scroll flex justify-center mb-8">
              <div className="relative w-40 h-40 sm:w-48 sm:h-48">
                <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/20">
                  <img
                    src="/images/face.webp"
                    alt="Pedro Augusto - Engenheiro de Software"
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
              </div>
            </div>

            <div className="animate-on-scroll space-y-8" ref={skillsRef}>
              <div className="flex items-center gap-3 mb-6">
                <h3 
                  className="text-xl sm:text-2xl font-semibold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {t('about.skills.qa')}
                </h3>
                <div className="h-px flex-1 bg-white/10" />
              </div>
              <div className="space-y-6">
                {Object.entries(skillsGroups).map(([category, skills]) => (
                  <div key={category} className="space-y-3">
                    <h4 className="text-white/60 font-medium text-xs uppercase tracking-wider">
                      {category}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="skill-chip px-3 py-1.5 bg-white/5 text-white/90 rounded-md text-sm border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-200 cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
