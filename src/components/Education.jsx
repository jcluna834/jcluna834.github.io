import { degrees, extras, ui } from '../content.js'
import { useText } from '../language.js'
import s from './Education.module.css'

export default function Education() {
  const { tx } = useText()
  return (
    <section id="education" className="section">
      <div className="wrap">
        <h2>{tx(ui.education)}</h2>
        <ul className={s.degrees}>
          {degrees.map((degree) => (
            <li key={degree.year}>
              <span className={s.year}>{degree.year}</span>
              <h3>{tx(degree.name)}</h3>
              <p>{tx(degree.org)}</p>
            </li>
          ))}
        </ul>
        <div className={s.extras}>
          {extras.filter((block) => block.items.length > 0).map((block) => (
            <div key={block.title.en}>
              <h3>{tx(block.title)}</h3>
              <ul>
                {block.items.map((item) => (
                  <li key={tx(item.name)}><strong>{tx(item.name)}</strong><span>{tx(item.detail)}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
