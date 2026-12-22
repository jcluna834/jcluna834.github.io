import { useState } from 'react'
import { contact, ui } from '../content.js'
import { useText } from '../language.js'
import s from './Contact.module.css'

const icons = {
  email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.500 7 8.500 6.500L20.500 7" /></>,
  phone: <path d="M6.500 3h3l1.500 4.500-2 1.500a12 12 0 0 0 6 6l1.500-2 4.500 1.500v3a2 2 0 0 1-2.200 2A17 17 0 0 1 4.500 5.200 2 2 0 0 1 6.500 3Z" />,
}

function CopyButton({ value, label }) {
  const { tx } = useText()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* the value stays visible, so it can be selected by hand */ }
  }
  return <button onClick={copy} aria-label={`${tx(ui.copy)}: ${label}`}><span aria-live="polite">{tx(copied ? ui.copied : ui.copy)}</span></button>
}

function Row({ icon, title, value, copyValue, href, action }) {
  return (
    <div className={s.row}>
      <svg viewBox="0 0 24 24" aria-hidden="true">{icons[icon]}</svg>
      <div className={s.value}>
        <h3>{title}</h3>
        <p>{value}</p>
      </div>
      <div className={s.actions}>
        <a href={href}>{action}</a>
        <CopyButton value={copyValue} label={title} />
      </div>
    </div>
  )
}

export default function Contact() {
  const { tx } = useText()
  return (
    <footer id="contact" className={s.contact}>
      <div className={`wrap ${s.layout}`}>
        <div>
          <h2>{tx(ui.hello)}</h2>
          <p className={s.invite}>{tx(ui.invite)}</p>
          <ul className={s.links}>
            <li><a href={contact.linkedin}>LinkedIn</a></li>
            <li><a href={contact.github}>GitHub</a></li>
            <li><a href={contact.cv} target="_blank" rel="noopener">{tx(ui.viewCv)}</a></li>
          </ul>
          <p className={s.city}>{contact.city}</p>
        </div>
        <div className={s.panel}>
          <Row icon="email" title={tx(ui.email)} value={contact.email} copyValue={contact.email} href={`mailto:${contact.email}`} action={tx(ui.write)} />
          <Row icon="phone" title={tx(ui.phone)} value={contact.phoneLabel} copyValue={contact.phone} href={`tel:${contact.phone}`} action={tx(ui.call)} />
        </div>
      </div>
    </footer>
  )
}
