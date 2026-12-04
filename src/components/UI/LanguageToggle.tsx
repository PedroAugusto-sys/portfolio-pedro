import { useLanguage } from '../../contexts/LanguageContext'

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage()

  return (
    <button
      onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}
      className="relative group"
      aria-label={`Switch to ${language === 'pt' ? 'English' : 'Portuguese'}`}
      title={`Switch to ${language === 'pt' ? 'English' : 'Portuguese'}`}
    >
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-200">
        <span className="text-xs font-medium text-white/70 group-hover:text-white transition-colors">
          {language === 'pt' ? 'PT' : 'EN'}
        </span>
        <svg 
          className="w-3 h-3 text-white/50 group-hover:text-white/70 transition-colors" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
        </svg>
      </div>
    </button>
  )
}

export default LanguageToggle
