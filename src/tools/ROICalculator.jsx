import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import './ROICalculator.css'

const fmt = (n) =>
  n < 0
    ? '-$' + Math.abs(n).toLocaleString('en-US', { maximumFractionDigits: 0 })
    : '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 })

export default function ROICalculator() {
  const [inputs, setInputs] = useState({
    totalInvestment: 750000,
    maintenanceRate: 0.05,
    operatorsReplaced: 1,
    operatorWage: 25,
    shiftsPerDay: 3,
    hoursPerShift: 8,
    daysPerYear: 250,
    supervisorHours: 1,
    supervisorWage: 28,
    manualScrapRate: 0.1,
    robotScrapRate: 0.01,
    costPerScrappedPart: 12,
    annualGoodParts: 250000,
  })

  const set = (key) => (e) => {
    const val = e.target.value
    setInputs((prev) => ({ ...prev, [key]: val === '' ? '' : Number(val) }))
  }

  const calc = useMemo(() => {
    const i = inputs
    const annualLaborRemoved =
      i.operatorsReplaced * i.operatorWage * i.hoursPerShift * i.shiftsPerDay * i.daysPerYear
    const supervisorCost =
      i.supervisorHours * i.supervisorWage * i.daysPerYear
    const netLabor = annualLaborRemoved - supervisorCost

    // manual total parts = good parts / (1 - scrap rate)
    const manualTotalParts = i.annualGoodParts / (1 - i.manualScrapRate)
    const robotTotalParts = i.annualGoodParts / (1 - i.robotScrapRate)
    const scrapSavings =
      (manualTotalParts - robotTotalParts) * i.costPerScrappedPart

    const annualMaintenance = -(i.totalInvestment * i.maintenanceRate)
    const totalAnnualNet = netLabor + scrapSavings + annualMaintenance
    const simplePayback =
      totalAnnualNet > 0 ? i.totalInvestment / totalAnnualNet : Infinity

    const cumulative = (years) => totalAnnualNet * years + annualMaintenance * 0 // maintenance already included
    return {
      annualLaborRemoved,
      supervisorCost: -supervisorCost,
      netLabor,
      scrapSavings,
      annualMaintenance,
      totalAnnualNet,
      simplePayback,
      cumulative5: totalAnnualNet * 5,
      cumulative10: totalAnnualNet * 10,
      cumulative15: totalAnnualNet * 15,
    }
  }, [inputs])

  const [complete, setComplete] = useState(false)

  return (
    <div className="roi-page">
      <Link to="/" className="roi-back">← Back to Tools</Link>

      <div className="roi-header">
        <h1>🏦 ROI Calculator</h1>
        <p>Calculate the return on investment for your robotic press brake cell</p>
      </div>

      <div className="roi-layout">
        {/* Left: Inputs */}
        <div className="roi-panel roi-inputs">
          <h2><span className="panel-icon">$</span> Investment &amp; Operations</h2>

          <div className="input-row">
            <InputField label="Total Investment" value={inputs.totalInvestment} onChange={set('totalInvestment')} hint="From configured cell" />
            <InputField label="Maintenance Rate" value={inputs.maintenanceRate} onChange={set('maintenanceRate')} hint="% of CapEx annually" />
          </div>
          <div className="input-row">
            <InputField label="Operators Replaced" value={inputs.operatorsReplaced} onChange={set('operatorsReplaced')} hint="per shift" />
            <InputField label="Operator Wage" value={inputs.operatorWage} onChange={set('operatorWage')} hint="$/hour (fully burdened)" />
          </div>
          <div className="input-row input-row-3">
            <InputField label="Shifts/Day" value={inputs.shiftsPerDay} onChange={set('shiftsPerDay')} />
            <InputField label="Hours/Shift" value={inputs.hoursPerShift} onChange={set('hoursPerShift')} />
            <InputField label="Days/Year" value={inputs.daysPerYear} onChange={set('daysPerYear')} />
          </div>
          <div className="input-row">
            <InputField label="Supervisor Hours" value={inputs.supervisorHours} onChange={set('supervisorHours')} hint="per day (monitoring)" />
            <InputField label="Supervisor Wage" value={inputs.supervisorWage} onChange={set('supervisorWage')} hint="$/hour" />
          </div>
          <div className="input-row">
            <InputField label="Manual Scrap Rate" value={inputs.manualScrapRate} onChange={set('manualScrapRate')} hint="decimal (0.04 = 4%)" />
            <InputField label="Robot Scrap Rate" value={inputs.robotScrapRate} onChange={set('robotScrapRate')} hint="decimal (0.01 = 1%)" />
          </div>
          <div className="input-row">
            <InputField label="Cost per Scrapped Part" value={inputs.costPerScrappedPart} onChange={set('costPerScrappedPart')} hint="$ per part" />
            <InputField label="Annual Good Parts" value={inputs.annualGoodParts} onChange={set('annualGoodParts')} hint="parts per year" />
          </div>
        </div>

        {/* Right: Results */}
        <div className="roi-panel roi-results">
          <h2><span className="panel-icon">📈</span> Financial Analysis</h2>

          <div className="result-row">
            <span className="result-label">Annual Labor Removed</span>
            <span className="result-value green">{fmt(calc.annualLaborRemoved)}</span>
          </div>
          <div className="result-row">
            <span className="result-label">Supervisor Labor Cost</span>
            <span className="result-value red">{fmt(calc.supervisorCost)}</span>
          </div>
          <div className="result-row">
            <span className="result-label">Net Labor Savings</span>
            <span className="result-value green">{fmt(calc.netLabor)}</span>
          </div>
          <div className="result-row">
            <span className="result-label">Scrap Savings</span>
            <span className="result-value green">{fmt(calc.scrapSavings)}</span>
          </div>
          <div className="result-row">
            <span className="result-label">Annual Maintenance</span>
            <span className="result-value red">{fmt(calc.annualMaintenance)}</span>
          </div>

          <div className="result-row result-highlight">
            <span className="result-label">Total Annual Net Savings</span>
            <span className="result-value green large">{fmt(calc.totalAnnualNet)}</span>
          </div>

          <div className="result-row">
            <span className="result-label bold">Simple Payback</span>
            <span className="result-value bold">
              {calc.simplePayback === Infinity ? 'N/A' : calc.simplePayback.toFixed(1) + ' years'}
            </span>
          </div>

          <div className="cumulative-section">
            <h3>Cumulative Net Savings</h3>
            <div className="cumulative-row">
              <span>5-year total:</span>
              <span className="result-value">{fmt(calc.cumulative5)}</span>
            </div>
            <div className="cumulative-row">
              <span>10-year total:</span>
              <span className="result-value">{fmt(calc.cumulative10)}</span>
            </div>
            <div className="cumulative-row">
              <span>15-year total:</span>
              <span className="result-value">{fmt(calc.cumulative15)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div className="roi-notes">
        <h3>Notes</h3>
        <ul>
          <li>Modify values in the blue input fields to adjust your analysis</li>
          <li>Labor savings = operators/shift &times; $/hr &times; hours/shift &times; shifts/day &times; days/year minus supervisor monitoring</li>
          <li>Scrap savings approximates difference in scrap parts for the same good-part demand</li>
          <li>Simple payback ignores financing/taxes; use this for quick estimates</li>
        </ul>
      </div>

      <div className="roi-cta">
        <button
          className={`roi-button ${complete ? 'complete' : ''}`}
          onClick={() => setComplete(true)}
        >
          {complete ? 'Analysis Complete' : 'Run Analysis'}
        </button>
      </div>
    </div>
  )
}

function InputField({ label, value, onChange, hint }) {
  return (
    <div className="input-field">
      <label>{label}</label>
      <input type="number" value={value} onChange={onChange} step="any" />
      {hint && <span className="input-hint">{hint}</span>}
    </div>
  )
}
