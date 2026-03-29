import { Zap } from 'lucide-react'
import './DashboardHeader.css'

export default function DashboardHeader() {
  const today = new Date()
  const formattedDate = today.toLocaleDateString('uk-UA', {
    day: 'numeric',
    month: 'long'
  })

  return (
    <div className="dashboard-header">
      <div className="header-title-group">
        <h1 className="page-title">Мій аккаунт</h1>
        <Zap className="title-icon" size={24} fill="#fbbf24" stroke="#fbbf24" />
      </div>
      <div className="header-date">
        Сьогодні, {formattedDate}
      </div>
    </div>
  )
}
