import Section from './Section'
const items = [['B.Tech, CSE (Artificial Intelligence and Machine Learning)', 'Sreenidhi University', '2025 – Present'],
  ['Intermediate', 'Resonance · 95%', '2023 – 2025'], ['School', "St. Mary's High School · CGPA 9.8/10", 'Completed 2023']]
export default function Education() {
  return <Section id="education" title="Education"><ol className="timeline">{items.map(([a, b, c]) =>
    <li key={a}><h3>{a}</h3><p>{b}</p><p>{c}</p></li>)}</ol></Section>
}
