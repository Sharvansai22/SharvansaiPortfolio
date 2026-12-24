import { createRoot } from 'react-dom/client'
import App from './App'
import Background from './components/Background'
import Effects from './components/Effects'
import './styles.css'
import './styles/futuristic.css'
createRoot(document.getElementById('root')).render(<><Background /><App /><Effects /></>)
