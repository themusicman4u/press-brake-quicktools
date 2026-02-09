import { Link } from 'react-router-dom'
import './ToolsList.css'

const tools = [
  {
    id: 'roi-calculator',
    title: 'ROI Calculator',
    description: 'Calculate the return on investment for your robotic press brake cell',
    icon: '🏦',
    path: '/tools/roi-calculator',
    category: 'Financial',
  },
]

export default function ToolsList() {
  return (
    <div className="tools-page">
      <header className="tools-header">
        <h1>
          <span className="header-icon">⚙️</span> Press Brake QuickTools
        </h1>
        <p>Fast, free calculators and utilities for press brake operations</p>
      </header>
      <div className="tools-grid">
        {tools.map((tool) => (
          <Link to={tool.path} key={tool.id} className="tool-card">
            <div className="tool-card-icon">{tool.icon}</div>
            <div className="tool-card-body">
              <span className="tool-card-category">{tool.category}</span>
              <h2>{tool.title}</h2>
              <p>{tool.description}</p>
            </div>
            <div className="tool-card-arrow">→</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
