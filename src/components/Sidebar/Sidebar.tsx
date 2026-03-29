import { ChevronDown } from 'lucide-react'
import { navItems } from '../../models/navigation'
import './Sidebar.css'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">📚</div>
        <div className="logo-text">
          <h1 className="brand-name">NeuroKids</h1>
          <p className="brand-subtitle">Розвивайте швидкість читання</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${item.active ? 'active' : ''}`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-profile">
        <div className="profile-avatar">МА</div>
        <div className="profile-info">
          <p className="profile-name">Михайло Андрощук</p>
        </div>
        <ChevronDown size={16} className="profile-chevron" />
      </div>
    </aside>
  )
}
