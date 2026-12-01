import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import styles from './styles.css?inline'

const host = document.getElementById('robot-optimization-roadmap')!
const shadow = host.attachShadow({ mode: 'open' })
const stylesheet = document.createElement('style')
stylesheet.textContent = styles
shadow.append(stylesheet)
const container = document.createElement('div')
shadow.append(container)

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
