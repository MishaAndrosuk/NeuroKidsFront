import { useNavigate, useLocation } from 'react-router-dom'
import { navItems } from '@/routes'
import { useAppSelector } from '@/redux/hooks'
import { routes } from '@/routes'
import './Sidebar.css'

export default function Sidebar() {
  const { user } = useAppSelector((state) => state.auth)
  const navigate = useNavigate()
  const location = useLocation()

  const getInitials = () => {
    if (!user) return 'NK'
    const firstInitial = user.first_name?.charAt(0) || ''
    const lastInitial = user.last_name?.charAt(0) || ''
    return `${firstInitial}${lastInitial}`.toUpperCase()
  }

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
            className={`nav-item ${location.pathname === item.route ? 'active' : ''}`}
            onClick={() => navigate(item.route)}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-profile-wrapper">
        <div
          className="sidebar-profile"
          onClick={() => navigate(routes.PRIVATE.PROFILE)}
        >
          <div className="profile-avatar">{getInitials()}</div>
          <div className="profile-info">
            <p className="profile-name">{user?.full_name || 'Користувач'}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
