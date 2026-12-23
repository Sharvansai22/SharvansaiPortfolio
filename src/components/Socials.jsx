import { Github, Linkedin, Code2, Mail } from 'lucide-react'
import { github, linkedin, codechef, email } from '../data'
const links = [['GitHub', github, Github], ['LinkedIn', linkedin, Linkedin], ['CodeChef', codechef, Code2], ['Email', `mailto:${email}`, Mail]]
export default function Socials() {
  return <div className="socials">{links.map(([name, url, Icon]) =>
    <a key={name} href={url} aria-label={name} title={name} {...(url.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}><Icon size={20} /></a>)}</div>
}
