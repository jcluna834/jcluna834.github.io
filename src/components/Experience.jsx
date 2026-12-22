import { useState } from 'react'
import { formatMonth, jobs, ui } from '../content.js'
import { useText } from '../language.js'
import CareerChart from './CareerChart.jsx'
import s from './Experience.module.css'

export default function Experience() {
  const { lang, tx } = useText()
  // Pointing at a job highlights it in both the chart and the list.
  const [selected, setSelected] = useState(null)

  return (
    <section id="experience">
      <div className={s.band}>
        <div className="wrap">
          <h2>{tx(ui.experience)}</h2>
          <p className={s.intro}>{tx(ui.timeline)}</p>
          <CareerChart selected={selected} onSelect={setSelected} />
        </div>
      </div>
      <ol className={`wrap ${s.list}`}>
        {jobs.map((job) => (
          <li
            key={job.start}
            className={`${s[job.type]} ${selected === job.start ? s.selected : ''}`}
            onPointerEnter={() => setSelected(job.start)}
            onPointerLeave={() => setSelected(null)}
          >
            <p className={s.when}>
              <time dateTime={job.start}>{formatMonth(job.start, lang)}</time> {lang === 'es' ? 'a' : 'to'} <time dateTime={job.end}>{formatMonth(job.end, lang)}</time>
            </p>
            <div>
              <h3>{tx(job.role)}</h3>
              <p>{tx(job.org)}</p>
              {job.highlights.length > 0 && <ul>{job.highlights.map((item) => <li key={item.en}>{tx(item)}</li>)}</ul>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
