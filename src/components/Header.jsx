import { useEffect, useState } from 'react'
import { ui } from '../content.js'
import { useText } from '../language.js'
import s from './Header.module.css'

const sections = ['experience', 'skills', 'education', 'contact']

export default function Header({ onLanguage }) {
  const { lang, tx } = useText()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  // Marks the section that is under the header while the page scrolls.
  useEffect(() => {
    const update = () => {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4
      const passed = sections.filter((id) => document.getElementById(id).getBoundingClientRect().top < innerHeight * 0.35)
      setActive(atEnd ? 'contact' : passed.at(-1) ?? '')
    }
    update()
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [])

  return (
    <header className={s.header}>
      <div className={`wrap ${s.bar}`}>
        <a className={s.name} href="#top">Julio Luna<span>{tx(ui.degree)}</span></a>
        <button className={s.toggle} aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{tx(ui.menu)}</button>
        <nav id="nav" className={`${s.nav} ${open ? s.open : ''}`}>
          {sections.map((id) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{tx(ui[id])}</a>
          ))}
        </nav>
        <div className={s.lang} role="group" aria-label={tx(ui.language)}>
          <button aria-pressed={lang === 'en'} onClick={() => onLanguage('en')} lang="en" title="English">EN</button>
          <button aria-pressed={lang === 'es'} onClick={() => onLanguage('es')} lang="es" title="Español">ES</button>
        </div>
      </div>
    </header>
  )
}
