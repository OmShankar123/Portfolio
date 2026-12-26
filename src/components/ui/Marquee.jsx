import data from '../../data/cv.json'

const words = data.skills
  .filter((s) => s.category !== 'Soft Skills')
  .map((s) => s.name.replace(/\s*\(.*\)/, ''))

export default function Marquee() {
  const row = words.map((w) => <span key={w}>{w}</span>)
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  )
}
