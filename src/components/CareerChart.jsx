import { jobs, milestones, ui } from '../content.js'
import { useText } from '../language.js'
import s from './CareerChart.module.css'

const toYears = (date) => {
  const [year, month] = date.split('-').map(Number)
  return year + (month - 1) / 12
}
const first = Math.floor(Math.min(...jobs.map((job) => toYears(job.start))))
const last = Math.ceil(Math.max(...jobs.map((job) => toYears(job.end))))
const percent = (years) => `${(years / (last - first)) * 100}%`
const years = Array.from({ length: last - first }, (_, i) => first + i)

// The list below the chart has the same facts, so screen readers skip the chart.
export default function CareerChart({ selected, onSelect }) {
  const { tx } = useText()
  return (
    <div className={s.chart} aria-hidden="true">
      <div className={s.years}>{years.map((year) => <i key={year} style={{ left: percent(year - first) }}><span>{year}</span></i>)}</div>
      {['industry', 'university'].map((type) => (
        <div key={type} className={s.lane}>
          <p>{tx(ui[type])}</p>
          <div className={s.track}>
            {jobs.filter((job) => job.type === type).map((job) => {
              const length = toYears(job.end) - toYears(job.start)
              const faded = selected && selected !== job.start
              return (
                <span
                  key={job.start}
                  className={`${s.bar} ${s[type]} ${length < 0.55 ? s.short : ''} ${faded ? s.faded : ''}`}
                  style={{ left: percent(toYears(job.start) - first), width: percent(length) }}
                  onPointerEnter={() => onSelect(job.start)}
                  onPointerLeave={() => onSelect(null)}
                ><b>{tx(job.short)}</b></span>
              )
            })}
          </div>
        </div>
      ))}
      <div className={s.lane}>
        <p>{tx(ui.milestones)}</p>
        <div className={s.track}>
          {milestones.map((item) => <span key={item.year} className={s.dot} style={{ left: percent(item.year + 0.5 - first) }}><b>{tx(item.name)}</b></span>)}
        </div>
      </div>
    </div>
  )
}
