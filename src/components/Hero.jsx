import { Github, Linkedin, MapPin } from 'lucide-react'
import { github, linkedin, resume } from '../data'
export default function Hero() {
  return <section id="home" className="wrap hero">
    <h1>Hi, I'm <span className="detect">Sharvansai Yadavalli</span></h1>
    <p className="role">Aspiring AI/ML Engineer</p>
    <p className="tag">Exploring technology. Building solutions. Creating impact.</p>
    <p>I am a Computer Science student specialising in Artificial Intelligence and Machine Learning, passionate about technology, innovation and building practical solutions to real-world problems. I enjoy learning new technologies, exploring AI applications and developing my technical and leadership skills.</p>
    <div className="row">
      <a className="btn primary" href="#projects">View Projects</a>
      {resume && <a className="btn" href={resume} download>Download Resume</a>}
      <a className="btn" href={github} target="_blank" rel="noreferrer"><Github size={18} />GitHub</a>
      <a className="btn" href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} />LinkedIn</a>
    </div>
    <p className="row"><MapPin size={18} />Hyderabad, Telangana, India</p>
  </section>
}
