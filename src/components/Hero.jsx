import photo from '../assets/julio.jpg'
import { contact, ui } from '../content.js'
import { useText } from '../language.js'
import s from './Hero.module.css'

export default function Hero() {
  const { tx } = useText()
  return (
    <section id="top" className={`wrap ${s.hero}`}>
      <div>
        <h1>Julio Luna</h1>
        <p className={s.role}>{tx(ui.role)}</p>
        <p className={s.pitch}>{tx(ui.pitch)}</p>
        <div className={s.actions}>
          <a className={s.primary} href={`mailto:${contact.email}`}>{tx(ui.write)}</a>
          <a href={contact.cv} target="_blank" rel="noopener">{tx(ui.viewCv)}</a>
          <a href={contact.linkedin}>LinkedIn</a>
          <a href={contact.github}>GitHub</a>
        </div>
      </div>
      <div className={s.photo}><img src={photo} width="560" height="560" alt={tx(ui.photo)} /></div>
    </section>
  )
}
