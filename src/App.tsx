import {useEffect, useRef, useState} from 'react'
import {animate, stagger} from 'animejs'
import './App.css'
import {DEFAULT_LOCALE, isLocale, translations, type Locale, type SectionKey} from './i18n'
import {AboutSection} from './sections/AboutSection'
import {CareerSection} from './sections/CareerSection'
import {EducationSection} from './sections/EducationSection'
import {NonProfitSection} from './sections/NonProfitSection'
import {TechStackSection} from './sections/TechStackSection'

const PARTICLES = Array.from({length: 28}, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 5 + 3,
}))

const LANGUAGE_QUERY_PARAM = 'lang'
const LANGUAGE_STORAGE_KEY = 'whoami.language'
const SECTION_ORDER: SectionKey[] = ['about', 'career', 'education', 'nonProfit', 'techStack']

function getInitialLanguage(): Locale {
    const params = new URLSearchParams(window.location.search)
    const urlLanguage = params.get(LANGUAGE_QUERY_PARAM)
    if (isLocale(urlLanguage)) return urlLanguage
    const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (isLocale(storedLanguage)) return storedLanguage
    return DEFAULT_LOCALE
}

function App() {
    const [language, setLanguage] = useState<Locale>(getInitialLanguage)
    const [activeSection, setActiveSection] = useState<SectionKey>('about')
    const contentRef = useRef<HTMLDivElement>(null)

    const t = translations[language]

    // URL + localStorage sync
    useEffect(() => {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
        const params = new URLSearchParams(window.location.search)
        if (params.get(LANGUAGE_QUERY_PARAM) !== language) {
            params.set(LANGUAGE_QUERY_PARAM, language)
            const nextSearch = params.toString()
            const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`
            window.history.replaceState(null, '', nextUrl)
        }
    }, [language])

    useEffect(() => {
        const onPopState = () => {
            const urlLanguage = new URLSearchParams(window.location.search).get(LANGUAGE_QUERY_PARAM)
            if (isLocale(urlLanguage)) setLanguage(urlLanguage)
        }
        window.addEventListener('popstate', onPopState)
        return () => window.removeEventListener('popstate', onPopState)
    }, [])

    // Floating particles
    useEffect(() => {
        animate('.particle', {
            translateX: () => Math.random() * 70 - 35,
            translateY: () => Math.random() * 70 - 35,
            opacity: () => 0.15 + Math.random() * 0.45,
            duration: () => 5000 + Math.random() * 6000,
            delay: () => Math.random() * 3000,
            loop: true,
            direction: 'alternate',
            easing: 'easeInOutSine',
        })
    }, [])

    // Topbar entrance on mount
    useEffect(() => {
        animate('.app-title', {opacity: [0, 1], translateY: [-16, 0], duration: 600, easing: 'easeOutCubic'})
        animate('.topbar nav li', {opacity: [0, 1], translateY: [-16, 0], delay: stagger(60, {start: 80}), duration: 500, easing: 'easeOutCubic'})
        animate('.language-picker', {opacity: [0, 1], translateY: [-16, 0], duration: 500, delay: 300, easing: 'easeOutCubic'})
    }, [])

    // Content transition on section change
    useEffect(() => {
        if (!contentRef.current) return
        animate(contentRef.current, {opacity: [0, 1], translateY: [18, 0], duration: 420, easing: 'easeOutCubic'})
        if (activeSection === 'about') {
            animate('.portrait', {opacity: [0, 1], scale: [0.94, 1], duration: 700, delay: 80, easing: 'easeOutCubic'})
            animate('.about-text', {opacity: [0, 1], translateY: [20, 0], duration: 500, delay: 180, easing: 'easeOutCubic'})
        } else {
            animate('.content-list li, .entry-card, .tech-card', {
                opacity: [0, 1], translateX: [-16, 0],
                delay: stagger(70, {start: 120}), duration: 400, easing: 'easeOutCubic',
            })
        }
    }, [activeSection])

    const renderContent = () => {
        switch (activeSection) {
            case 'about':     return <AboutSection data={t.sections.about}/>
            case 'career':    return <CareerSection data={t.sections.career}/>
            case 'education': return <EducationSection data={t.sections.education}/>
            case 'nonProfit': return <NonProfitSection data={t.sections.nonProfit}/>
            case 'techStack': return <TechStackSection data={t.sections.techStack}/>
        }
    }

    return (
        <div className="app-shell">
            <div className="particles-bg" aria-hidden="true">
                {PARTICLES.map((p) => (
                    <span key={p.id} className="particle" style={{left: p.left, top: p.top, width: p.size, height: p.size}}/>
                ))}
            </div>
            <header className="topbar">
                <span className="app-title">{t.appTitle}</span>
                <nav aria-label="Sections">
                    <ul>
                        {SECTION_ORDER.map((key) => (
                            <li key={key}>
                                <button
                                    type="button"
                                    className={activeSection === key ? 'active' : ''}
                                    onClick={() => setActiveSection(key)}
                                >
                                    {t.sections[key].label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="language-picker">
                    <label htmlFor="language-select">{t.languageLabel}</label>
                    <select
                        id="language-select"
                        value={language}
                        onChange={(event) => setLanguage(event.target.value as Locale)}
                    >
                        <option value="en">English</option>
                        <option value="sv">Svenska</option>
                    </select>
                </div>
            </header>

            <main className="content" ref={contentRef}>
                {renderContent()}
            </main>
        </div>
    )
}

export default App
