import { useEffect, useState } from 'react'
import { LanguageContext } from './language.js'
import { ui } from './content.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'

function firstLanguage() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'en' || saved === 'es') return saved
  } catch { /* storage can be blocked */ }
  return 'en'
}

export default function App() {
  const [lang, setLang] = useState(firstLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = ui.title[lang]
    try { localStorage.setItem('lang', lang) } catch { /* storage can be blocked */ }
  }, [lang])

  return (
    <LanguageContext.Provider value={lang}>
      <Header onLanguage={setLang} />
      <main>
        <Hero />
        <Experience />
        <Skills />
        <Education />
      </main>
      <Contact />
    </LanguageContext.Provider>
  )
}
