import { Github } from 'lucide-react'
import Section from './Section'
export default function Projects() {
  return <Section id="projects" title="Project"><article className="card project">
    <h3>AI-Based Event Crowd Detection System</h3>
    <p>A computer vision system (CrowdSense AI) that monitors crowd activity in event environments, detects people and analyses crowd levels to support safer event management. It is an educational prototype.</p>
    <ul>
      <li>People detection and counting in images and sampled video frames</li>
      <li>Crowd levels from Low to Critical, with capacity alerts</li>
      <li>Heatmap showing where detected people are concentrated</li>
      <li>Streamlit dashboard with session history, trend chart and CSV export</li>
    </ul>
    <ul className="chips">{['Python', 'OpenCV', 'YOLO', 'Streamlit', 'Computer Vision'].map(t => <li key={t}>{t}</li>)}</ul>
    <a className="btn" href="https://github.com/Sharvansai22/CrowdSense-AI" target="_blank" rel="noreferrer"><Github size={18} />View source code</a>
  </article></Section>
}
