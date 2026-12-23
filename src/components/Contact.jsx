import Section from './Section'
import Socials from './Socials'
import { email } from '../data'
export default function Contact() {
  const send = e => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(`${f.message}\n\n${f.name}\n${f.email}`)}`
  }
  return <Section id="contact" title="Let's Build Something Meaningful Together">
    <p>I'm always interested in connecting with people, exploring opportunities and collaborating on innovative ideas.</p>
    <a className="btn primary" href={`mailto:${email}`}>Email me</a><Socials />
    <form onSubmit={send}>
      <label>Name<input name="name" required /></label>
      <label>Email<input name="email" type="email" required /></label>
      <label>Subject<input name="subject" required /></label>
      <label>Message<textarea name="message" rows="5" required /></label>
      <button className="btn primary">Open in email app</button>
    </form>
  </Section>
}
