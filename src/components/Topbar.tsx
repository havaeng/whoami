import type {SectionKey, TranslationDictionary, Locale} from '../i18n'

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
            <div className="language-picker">
                <label htmlFor="language-select">{languageLabel}</label>
                <select
                    id="language-select"
                    value={language}
                    onChange={(e) => onLanguageChange(e.target.value as Locale)}
                >
                    <option value="en">English</option>
                    <option value="sv">Svenska</option>
                </select>
            </div>
        </header>
    )
}

