import { useEffect, useState } from 'react'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { trackSectionView } from '../../utils/analytics'
import { useLanguage } from '../../contexts/LanguageContext'
import gsap from 'gsap'

const ProjectsNew = () => {
  const { t } = useLanguage()
  const { elementRef, hasIntersected } = useIntersectionObserver({ 
    threshold: 0.1,
    rootMargin: '100px',
    persist: true
  })
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const projects = [
    {
      id: 6,
      titleKey: 'projects.project6.title',
      descriptionKey: 'projects.project6.description',
      technologies: ['Selenium', 'Playwright', 'Python', 'Java', 'CI/CD'],
      github: 'https://github.com/PedroAugusto-sys/qa_automacao',
      image: '/images/gears.jpeg',
      featured: true,
      size: 'large', // Editorial: large featured item
    },
    {
      id: 7,
      titleKey: 'projects.project7.title',
      descriptionKey: 'projects.project7.description',
      technologies: ['JavaScript', 'Tampermonkey', 'QA'],
      github: 'https://github.com/PedroAugusto-sys/geradorRelatorioAutomaticoQA',
      image: '/images/qa-livro.jpg',
      featured: true,
      size: 'medium',
    },
    {
      id: 11,
      titleKey: 'projects.project11.title',
      descriptionKey: 'projects.project11.description',
      technologies: ['React', 'TypeScript', 'Tailwind CSS'],
      github: 'https://github.com/PedroAugusto-sys/ticket-flowZ',
      preview: 'https://ticketflowz.netlify.app/',
      image: '/images/projects/ticketflow-demo.gif',
      featured: true,
      size: 'medium',
    },
    {
      id: 2,
      titleKey: 'projects.project2.title',
      descriptionKey: 'projects.project2.description',
      technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
      github: 'https://github.com/PedroAugusto-sys/financas',
      image: '/images/dinheiro.jpg',
      featured: true,
      size: 'small',
    },
    {
      id: 1,
      titleKey: 'projects.project1.title',
      descriptionKey: 'projects.project1.description',
      technologies: ['Java', 'Spring', 'React', 'TypeScript'],
      github: 'https://github.com/Usales/EaDuck',
      preview: 'https://weaduck.netlify.app/',
      image: '/images/projects/eaduck-demo.gif',
      featured: true,
      size: 'small',
    },
    {
      id: 8,
      titleKey: 'projects.project8.title',
      descriptionKey: 'projects.project8.description',
      technologies: ['JavaScript', 'Chrome Extension', 'Manifest V3'],
      github: 'https://github.com/PedroAugusto-sys/mantis_notificator',
      image: '/images/timeline.png',
      size: 'small',
    },
    {
      id: 5,
      titleKey: 'projects.project5.title',
      descriptionKey: 'projects.project5.description',
      technologies: ['JavaScript', 'Chrome Extension'],
      github: 'https://github.com/PedroAugusto-sys/Assistente-Escolar',
      image: '/images/credencial.png',
      size: 'small',
    },
    {
      id: 4,
      titleKey: 'projects.project4.title',
      descriptionKey: 'projects.project4.description',
      technologies: ['Python', 'FastAPI', 'MongoDB', 'Pandas'],
      github: 'https://github.com/PedroAugusto-sys/bigdata',
      image: '/images/educacional.png',
      size: 'small',
    },
  ]

  useEffect(() => {
    if (hasIntersected) {
      trackSectionView('projects')
    }
  }, [hasIntersected])

  useEffect(() => {
    if (!hasIntersected || !elementRef.current) return

    const items = elementRef.current.querySelectorAll('.project-item')
    items.forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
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
  }, [hasIntersected, elementRef])

  return (
    <section
      id="projects"
      ref={elementRef}
      className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-baseline gap-4 mb-4">
            <span className="text-sm font-mono text-white/40">01</span>
            <h2
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white"
              style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}
            >
              {t('projects.title')}
            </h2>
          </div>
          <p className="text-white/60 text-lg max-w-2xl ml-12" style={{ lineHeight: '1.6' }}>
            {t('projects.subtitle.impact')} <strong className="text-white font-medium">{t('projects.subtitle.qa')}</strong>, <strong className="text-white font-medium">{t('projects.subtitle.sdet')}</strong> {t('projects.subtitle.outro')}
          </p>
        </div>

        {/* Editorial/Bento Grid Layout */}
        <div className="space-y-6">
          {/* Large featured project - Full width with number */}
          {projects.filter(p => p.size === 'large').map((project, idx) => (
            <div
              key={project.id}
              className="project-item group relative"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="flex flex-col lg:flex-row gap-6 items-start">
                {/* Number */}
                <div className="text-8xl sm:text-9xl font-bold text-white/5 select-none" style={{ fontFamily: 'var(--font-display)' }}>
                  {String(idx + 1).padStart(2, '0')}
                </div>

                {/* Content */}
                <div className="flex-1 space-y-4">
                  <div>
                    <h3
                      className="text-3xl sm:text-4xl font-semibold text-white mb-2 group-hover:text-white/80 transition-colors"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {t(project.titleKey)}
                    </h3>
                    <p className="text-white/60 text-base sm:text-lg leading-relaxed max-w-3xl">
                      {t(project.descriptionKey)}
                    </p>
                  </div>

                  {/* Tags as plain text */}
                  <div className="flex flex-wrap gap-2 text-sm text-white/50">
                    {project.technologies.map((tech, i) => (
                      <span key={tech}>
                        {tech}
                        {i < project.technologies.length - 1 && ' • '}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4 pt-2">
                    {project.preview && (
                      <a
                        href={project.preview}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-white hover:text-white/70 transition-colors font-medium"
                      >
                        Ver demo →
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>

                {/* Preview image on hover */}
                {project.image && hoveredProject === project.id && (
                  <div className="hidden lg:block absolute right-0 top-0 w-80 h-60 rounded-lg overflow-hidden border border-white/10">
                    <img
                      src={project.image}
                      alt={t(project.titleKey)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Divider */}
              <div className="mt-6 h-px bg-white/10" />
            </div>
          ))}

          {/* Medium projects - 2 column grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.filter(p => p.size === 'medium').map((project) => (
              <div
                key={project.id}
                className="project-item group"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div className="space-y-4">
                  {/* Image */}
                  {project.image && (
                    <div className="aspect-video rounded-lg overflow-hidden border border-white/10 bg-white/5">
                      <img
                        src={project.image}
                        alt={t(project.titleKey)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  <div>
                    <h3
                      className="text-xl sm:text-2xl font-semibold text-white mb-2"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {t(project.titleKey)}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-3">
                      {t(project.descriptionKey)}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 text-xs text-white/50 mb-3">
                      {project.technologies.slice(0, 3).map((tech, i) => (
                        <span key={tech}>
                          {tech}
                          {i < Math.min(project.technologies.length, 3) - 1 && ' • '}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-3 text-sm">
                      {project.preview && (
                        <a
                          href={project.preview}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white hover:text-white/70 transition-colors"
                        >
                          Ver demo →
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white/60 hover:text-white transition-colors"
                        >
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Small projects - Compact list */}
          <div className="space-y-4 pt-8">
            <h3 className="text-xl font-semibold text-white/70 mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              {t('projects.other')}
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.filter(p => p.size === 'small').map((project) => (
                <div
                  key={project.id}
                  className="project-item group p-5 border border-white/10 rounded-lg hover:border-white/20 hover:bg-white/5 transition-all"
                >
                  <h4 className="text-base font-semibold text-white mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                    {t(project.titleKey)}
                  </h4>
                  <p className="text-white/50 text-xs mb-3 line-clamp-2">
                    {t(project.descriptionKey)}
                  </p>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-white/60 hover:text-white transition-colors"
                    >
                      Ver código ↗
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProjectsNew
