import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '../../hooks/useGSAP'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { trackSectionView } from '../../utils/analytics'
import { useLanguage } from '../../contexts/LanguageContext'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Achievements = () => {
  const { t } = useLanguage()
  const { elementRef, hasIntersected } = useIntersectionObserver({ 
    threshold: 0.2,
    rootMargin: '200px',
    persist: true
  })
  const { animateIn } = useGSAP()
  const animationsCreatedRef = useRef(false)
  const statsRefs = useRef<(HTMLDivElement | null)[]>([])
  const [displayValues, setDisplayValues] = useState<number[]>([0, 0, 0])

  useEffect(() => {
    if (hasIntersected) {
      trackSectionView('achievements')
    }
  }, [hasIntersected])

  useEffect(() => {
    if (hasIntersected && elementRef.current && !animationsCreatedRef.current) {
      const titleSection = elementRef.current.querySelector('h2')?.parentElement
      if (titleSection) {
        gsap.set(titleSection, { opacity: 0, y: 30 })
        gsap.to(titleSection, {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleSection,
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true,
          },
        })
      }

      const statsData = [
        { label: t('achievements.projects'), value: '10+' },
        { label: t('achievements.technologies'), value: '15+' },
        { label: t('achievements.years'), value: '3+' },
      ]
      
      const setupStatsAnimation = () => {
        const validStatsRefs = statsRefs.current.filter(ref => ref !== null)
        
        if (validStatsRefs.length !== statsData.length) {
          setTimeout(setupStatsAnimation, 50)
          return
        }
        
        statsRefs.current.forEach((statElement, index) => {
          if (!statElement || !statsData[index]) return
          
          gsap.set(statElement, { opacity: 0, y: 30, scale: 0.9 })
          
          const targetValue = statsData[index].value
          const numValue = parseInt(targetValue.replace(/\D/g, ''))
          
          gsap.to(statElement, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.4,
            delay: 0.05 + index * 0.05,
            ease: 'back.out(1.2)',
            scrollTrigger: {
              trigger: statElement,
              start: 'top 90%',
              toggleActions: 'play none none none',
              once: true,
              onEnter: () => {
                const obj = { value: 0 }
                gsap.to(obj, {
                  value: numValue,
                  duration: 2,
                  ease: 'power2.out',
                  onUpdate: () => {
                    setDisplayValues((prev) => {
                      const newValues = [...prev]
                      newValues[index] = Math.floor(obj.value)
                      return newValues
                    })
                  }
                })
              }
            },
          })
        })
      }
      
      setupStatsAnimation()

      const elements = elementRef.current.querySelectorAll('.animate-on-scroll')
      elements.forEach((el, index) => {
        gsap.set(el, { opacity: 0, x: -30 })
        gsap.to(el, {
          opacity: 1,
          x: 0,
          duration: 0.4,
          delay: 0.1 + index * 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true,
          },
        })
      })

      animationsCreatedRef.current = true
    }
  }, [hasIntersected, animateIn, elementRef])

  const achievements = [
    {
      id: 1,
      title: t('achievements.bachelor'),
      description: t('achievements.bachelor.desc'),
      year: '2025',
    },
    {
      id: 2,
      title: t('achievements.senior'),
      description: t('achievements.senior.desc'),
      year: '2023',
    },
    {
      id: 3,
      title: t('achievements.career'),
      description: t('achievements.career.desc'),
      year: '2022',
    },
  ]

  const stats = [
    { label: t('achievements.projects'), value: '10+' },
    { label: t('achievements.technologies'), value: '15+' },
    { label: t('achievements.years'), value: '3+' },
  ]

  return (
    <section
      id="achievements"
      ref={elementRef}
      className="relative min-h-screen py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Título */}
        <div className="text-center mb-12 animate-on-scroll">
          <h2 
            className="text-4xl sm:text-5xl font-bold text-white mb-3"
            style={{ fontFamily: 'var(--font-display)', lineHeight: '1.1', letterSpacing: '-0.02em' }}
          >
            {t('achievements.title')} <span className="text-white/80">{t('achievements.title.highlight')}</span>
          </h2>
          <div className="h-0.5 w-16 bg-white/30 mx-auto mb-4" />
          <p className="text-white/60 text-base sm:text-lg max-w-2xl mx-auto" style={{ lineHeight: '1.6' }}>
            {t('achievements.subtitle')}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="flex justify-center mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
            {stats.map((stat, index) => (
              <div
                key={index}
                ref={(el) => {
                  statsRefs.current[index] = el
                }}
                className="bg-white/5 border border-white/10 rounded-lg p-6 text-center animate-on-scroll 
                           transition-all duration-200 ease-out
                           hover:border-white/20 hover:bg-white/[0.07]
                           cursor-pointer group"
              >
                <div 
                  className="text-3xl sm:text-4xl font-bold text-white mb-2"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {displayValues[index]}{stat.value.replace(/\d+/g, '')}
                </div>
                <div className="text-white/60 text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline de Conquistas */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.id}
              className="flex gap-5 animate-on-scroll group transition-all duration-200 ease-out"
            >
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/80 font-semibold text-sm">
                  {index + 1}
                </div>
                {index < achievements.length - 1 && (
                  <div className="w-px h-full bg-white/10 mx-auto mt-2" />
                )}
              </div>
              <div className="flex-1 pb-6">
                <div className="text-white/50 text-xs font-medium mb-1 tracking-wide uppercase">
                  {achievement.year}
                </div>
                <h3 className="text-lg font-semibold text-white mb-1.5" style={{ fontFamily: 'var(--font-display)' }}>
                  {achievement.title}
                </h3>
                <p className="text-white/60 text-sm" style={{ lineHeight: '1.6' }}>
                  {achievement.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements
