import {useEffect, useRef, useState} from 'react'
import {animate, stagger} from 'animejs'
import './App.css'
import {DEFAULT_LOCALE, isLocale, translations, type Locale, type SectionKey} from './i18n'
import {AboutSection} from './sections/AboutSection'
import {CareerSection} from './sections/CareerSection'
import {EducationSection} from './sections/EducationSection'
import {NonProfitSection} from './sections/NonProfitSection'
import {TechStackSection} from './sections/TechStackSection'
import {LinksSection} from './sections/LinksSection'
import {ParticlesBackground} from './components/ParticlesBackground'
import {Topbar} from './components/Topbar'

const LANGUAGE_QUERY_PARAM = 'lang'
const LANGUAGE_STORAGE_KEY = 'whoami.language'
const SECTION_ORDER: SectionKey[] = ['about', 'career', 'education', 'nonProfit', 'techStack', 'links']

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

    useEffect(() => {
        document.documentElement.lang = language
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

    useEffect(() => {
        animate('.app-title', {opacity: [0, 1], translateY: [-16, 0], duration: 600, easing: 'easeOutCubic'})
        animate('.topbar nav li', {opacity: [0, 1], translateY: [-16, 0], delay: stagger(60, {start: 80}), duration: 500, easing: 'easeOutCubic'})
        animate('.language-picker', {opacity: [0, 1], translateY: [-16, 0], duration: 500, delay: 300, easing: 'easeOutCubic'})
    }, [])

    useEffect(() => {
        const content = contentRef.current
        if (!content) return
        animate(content, {opacity: [0, 1], translateY: [18, 0], duration: 420, easing: 'easeOutCubic'})
        if (activeSection === 'about') {
            animate('.portrait', {opacity: [0, 1], scale: [0.94, 1], duration: 700, delay: 80, easing: 'easeOutCubic'})
            animate('.about-text', {opacity: [0, 1], translateY: [20, 0], duration: 500, delay: 180, easing: 'easeOutCubic'})
        } else {
            const targets = content.querySelectorAll('.entry-card, .tech-card, .content-list:not(.role-content) li')
            animate(targets, {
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
            case 'links':     return <LinksSection data={t.sections.links}/>
        }
    }

    return (
        <div className="app-shell">
            <ParticlesBackground/>
            <Topbar
                appTitle={t.appTitle}
                sections={t.sections}
                sectionOrder={SECTION_ORDER}
                activeSection={activeSection}
                onSectionChange={setActiveSection}
                language={language}
                languageLabel={t.languageLabel}
                onLanguageChange={setLanguage}
            />
            <main className="content" ref={contentRef}>
                {renderContent()}
            </main>
        </div>
    )
}

export default App
