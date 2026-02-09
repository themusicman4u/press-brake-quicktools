import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import ToolsList from './pages/ToolsList.jsx'
import ROICalculator from './tools/ROICalculator.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ToolsList />} />
        <Route path="/tools/roi-calculator" element={<ROICalculator />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
