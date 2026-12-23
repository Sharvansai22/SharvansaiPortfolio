import Section from './Section'
const skills = { Programming: ['C', 'Python'], 'Web development': ['HTML', 'CSS', 'JavaScript', 'React.js'], 'Areas of interest': ['Artificial Intelligence', 'Machine Learning', 'Computer Vision', 'Problem Solving'] }
export default function Skills() {
  return <Section id="skills" title="Technical skills"><div className="grid">{Object.entries(skills).map(([group, items]) =>
    <article className="card" key={group}><h3>{group}</h3><ul className="chips">{items.map(i => <li key={i}>{i}</li>)}</ul></article>)}</div></Section>
}
