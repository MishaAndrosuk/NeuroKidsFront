import { ArrowRight, Clock } from 'lucide-react'
import './StatCard.css'

interface StatCardProps {
  title: string
  value?: string | number
  icon: string
  variant: 'light-purple' | 'dark-purple' | 'light' | 'dark'
  showClock?: boolean
}

export default function StatCard({ title, value, icon, variant, showClock }: StatCardProps) {
  return (
    <div className={`stat-card ${variant}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <h3 className="stat-title">{title}</h3>
        {value && <p className="stat-value">{value}</p>}
      </div>
      <button className="stat-button">
        {showClock ? <Clock size={20} /> : <ArrowRight size={20} />}
      </button>
    </div>
  )
}
