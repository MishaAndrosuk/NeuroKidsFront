import StatCard from './StatCard'
import { statsCards } from '../../models/stats'
import './StatsColumn.css'

export default function StatsColumn() {
  return (
    <div className="stats-column">
      {statsCards.map((card) => (
        <StatCard
          key={card.id}
          title={card.title}
          value={card.value}
          icon={card.icon}
          variant={card.variant}
          showClock={card.showClock}
        />
      ))}
    </div>
  )
}
