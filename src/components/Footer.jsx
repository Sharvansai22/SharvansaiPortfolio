import Socials from './Socials'
import { email } from '../data'
export default function Footer() {
  return <footer className="wrap"><strong>Sharvansai Yadavalli</strong><p>Aspiring AI/ML Engineer</p><Socials /><p><a href={`mailto:${email}`}>{email}</a></p><p>© {new Date().getFullYear()} Sharvansai Yadavalli</p></footer>
}
