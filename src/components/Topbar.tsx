import type {SectionKey, TranslationDictionary, Locale} from '../i18n'

const languageOptions = [
    {locale: 'sv', label: 'Svenska'},
    {locale: 'en', label: 'English'},
] as const

interface TopbarProps {
    appTitle: string
    sections: TranslationDictionary['sections']
    sectionOrder: SectionKey[]
    activeSection: SectionKey
    onSectionChange: (key: SectionKey) => void
    language: Locale
    languageLabel: string
    onLanguageChange: (locale: Locale) => void
}

export function Topbar({
    appTitle,
    sections,
    sectionOrder,
    activeSection,
    onSectionChange,
    language,
    languageLabel,
    onLanguageChange,
}: TopbarProps) {
    return (
        <header className="topbar">
            <span className="app-title">{appTitle}</span>
            <nav aria-label="Sections">
                <ul>
                    {sectionOrder.map((key) => (
                        <li key={key}>
                            <button
                                type="button"
                                className={activeSection === key ? 'active' : ''}
                                onClick={() => onSectionChange(key)}
                            >
                                {sections[key].label}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="language-picker" role="group" aria-label={languageLabel}>
                {languageOptions.map(({locale, label}) => (
                    <label key={locale} className="language-option" title={label}>
                        <input
                            type="radio"
                            name="portfolio-language"
                            value={locale}
                            checked={language === locale}
                            onChange={() => onLanguageChange(locale)}
                            aria-label={label}
                            lang={locale}
                        />
                        <span className="language-flag" aria-hidden="true">
                            {locale === 'sv'
                                ? <svg viewBox="0 0 16 10">
                                    <path fill="#006aa7" d="M0 0h16v10H0z"/>
                                    <path fill="#fecc02" d="M5 0h2v10H5zM0 4h16v2H0z"/>
                                </svg>
                                : <svg viewBox="0 0 60 30">
                                    <path fill="#012169" d="M0 0h60v30H0z"/>
                                    <path stroke="#fff" strokeWidth="6" d="m0 0 60 30m0-30L0 30"/>
                                    <path fill="#c8102e" d="M0 0v2.24L25.53 15H30zm60 0h-4.47L30 12.76V15zM60 30v-2.24L34.47 15H30zM0 30h4.47L30 17.24V15z"/>
                                    <path stroke="#fff" strokeWidth="10" d="M30 0v30M0 15h60"/>
                                    <path stroke="#c8102e" strokeWidth="6" d="M30 0v30M0 15h60"/>
                                </svg>}
                        </span>
                    </label>
                ))}
            </div>
        </header>
    )
}

