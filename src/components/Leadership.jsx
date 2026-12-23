import Section from './Section'
const items = [['Event coordination', 'University event management and coordination.'], ['Student leadership', 'Leading and working with student teams.'],
  ['Campus events', 'A keen interest in organising events on campus.'], ['NSS', 'Participation in community activities.']]
export default function Leadership() {
  return <Section id="leadership" title="Leadership and activities"><div className="grid">{items.map(([t, d]) =>
    <article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></Section>
}
