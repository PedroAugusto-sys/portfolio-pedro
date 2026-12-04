import { useEffect, useRef } from 'react'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { trackSectionView } from '../../utils/analytics'
import { useLanguage } from '../../contexts/LanguageContext'
import gsap from 'gsap'

const AchievementsNew = () => {
  const { t } = useLanguage()
  const { elementRef, hasIntersected } = useIntersectionObserver({ 
    threshold: 0.1,
    rootMargin: '100px',
    persist: true
  })
  const animationsCreatedRef = useRef(false)

  useEffect(() => {
    if (hasIntersected) {
      trackSectionView('achievements')
    }
  }, [hasIntersected])

  useEffect(() => {
    if (!hasIntersected || animationsCreatedRef.current || !elementRef.current) return

    const items = elementRef.current.querySelectorAll('.timeline-item, .stat-item')
    items.forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            once: true,
          },
        }
      )
    })

    animationsCreatedRef.current = true
  }, [hasIntersected, elementRef])

  const achievements = [
    {
      year: '2025',
      title: t('achievements.bachelor'),
      description: t('achievements.bachelor.desc'),
    },
    {
      year: '2023',
      title: t('achievements.senior'),
      description: t('achievements.senior.desc'),
    },
    {
      year: '2022',
      title: t('achievements.career'),
      description: t('achievements.career.desc'),
    },
  ]

  const stats = [
    { value: '10+', label: t('achievements.projects') },
    { value: '15+', label: t('achievements.technologies') },
    { value: '3+', label: t('achievements.years') },
  ]

  return (
    <section
      id="achievements"
      ref={elementRef}
      className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-baseline gap-4 mb-4">
            <span className="text-sm font-mono text-white/40">02</span>
            <h2
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white"
              style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}
            >
              {t('achievements.title')}
            </h2>
          </div>
          <p className="text-white/60 text-lg max-w-2xl ml-12" style={{ lineHeight: '1.6' }}>
            {t('achievements.subtitle')}
          </p>
        </div>

        {/* Stats - Minimal numbers */}
        <div className="grid grid-cols-3 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item text-center lg:text-left">
              <div
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-2"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {stat.value}
              </div>
              <div className="text-sm sm:text-base text-white/50">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Timeline - Editorial style */}
        <div className="space-y-12">
          {achievements.map((achievement, index) => (
            <div key={index} className="timeline-item flex gap-8 items-start group">
              {/* Year */}
              <div className="flex-shrink-0 w-20 text-right">
                <span className="text-2xl font-bold text-white/30 group-hover:text-white/50 transition-colors" style={{ fontFamily: 'var(--font-display)' }}>
                  {achievement.year}
                </span>
              </div>

              {/* Connector */}
              <div className="flex flex-col items-center pt-2">
                <div className="w-3 h-3 rounded-full bg-white/20 group-hover:bg-white/40 transition-colors" />
                {index < achievements.length - 1 && (
                  <div className="w-px h-full bg-white/10 mt-2" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-8">
                <h3
                  className="text-2xl sm:text-3xl font-semibold text-white mb-2 group-hover:text-white/80 transition-colors"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {achievement.title}
                </h3>
                <p className="text-white/60 leading-relaxed max-w-2xl">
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

export default AchievementsNew
