import { skills, ui } from '../content.js'
import { useText } from '../language.js'
import s from './Skills.module.css'

const icons = {
  data: <><ellipse cx="12" cy="5.5" rx="7.5" ry="3" /><path d="M4.500 5.500v13c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3v-13M4.500 12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3" /></>,
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  cloud: <path d="M7 19a4.500 4.500 0 0 1-.6-8.960 6 6 0 0 1 11.500 1.500A3.800 3.800 0 0 1 17.500 19Z" />,
  check: <path d="M3 12.500 8 17.500 19 6.500M13 17.500l1 0L22 9" />,
  plan: <><rect x="3" y="3" width="7" height="6" rx="1" /><rect x="14" y="15" width="7" height="6" rx="1" /><path d="M6.500 9v9H14" /></>,
}

export default function Skills() {
  const { tx } = useText()
  return (
    <section id="skills" className="section alt">
      <div className="wrap">
        <h2>{tx(ui.skills)}</h2>
        <div className={s.grid}>
          {skills.map((group) => (
            <div key={group.icon} className={`${s.card} ${group.wide ? s.wide : ''}`}>
              <h3><svg viewBox="0 0 24 24" aria-hidden="true">{icons[group.icon]}</svg>{tx(group.name)}</h3>
              <ul>{group.items.map((item) => <li key={tx(item)}>{tx(item)}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
