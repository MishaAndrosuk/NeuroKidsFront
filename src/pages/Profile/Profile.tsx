import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useGetProfileQuery } from '@/redux/auth/authApiSlice'
import { useAppDispatch } from '@/redux/hooks'
import { logout } from '@/redux/auth/authSlice'
import { apiSlice } from '@/redux/api/apiSlice'
import { routes } from '@/routes'
import { User, Mail, Award, Coins, TrendingUp, LogOut } from 'lucide-react'
import './Profile.css'

const Profile: React.FC = () => {
  const { data: user, isLoading, isError } = useGetProfileQuery()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    dispatch(apiSlice.util.resetApiState())
    navigate(routes.PUBLIC.LOGIN)
  }

  if (isLoading) {
    return <div className="profile-loading">Завантаження...</div>
  }

  if (isError || !user) {
    return <div className="profile-loading">Помилка завантаження профілю</div>
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">
          <User size={48} />
        </div>
        <h1>{user.full_name}</h1>
        <p className="profile-email">
          <Mail size={16} />
          {user.email}
        </p>
        <button className="profile-logout-btn" onClick={handleLogout}>
          <LogOut size={16} />
          Вийти
        </button>
      </div>

      <div className="profile-stats">
        <div className="profile-stat-card">
          <div className="profile-stat-icon level">
            <TrendingUp size={24} />
          </div>
          <div className="profile-stat-content">
            <span className="profile-stat-label">Рівень</span>
            <span className="profile-stat-value">{user.level}</span>
          </div>
        </div>

        <div className="profile-stat-card">
          <div className="profile-stat-icon coins">
            <Coins size={24} />
          </div>
          <div className="profile-stat-content">
            <span className="profile-stat-label">Монети</span>
            <span className="profile-stat-value">{user.coins}</span>
          </div>
        </div>

        <div className="profile-stat-card">
          <div className="profile-stat-icon rewards">
            <Award size={24} />
          </div>
          <div className="profile-stat-content">
            <span className="profile-stat-label">Нагороди</span>
            <span className="profile-stat-value">{user.total_rewards}</span>
          </div>
        </div>
      </div>

      <div className="profile-info">
        <h2>Інформація про профіль</h2>
        <div className="profile-info-grid">
          <div className="profile-info-item">
            <span className="profile-info-label">Ім'я:</span>
            <span className="profile-info-value">{user.first_name}</span>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">Прізвище:</span>
            <span className="profile-info-value">{user.last_name}</span>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">Email:</span>
            <span className="profile-info-value">{user.email}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
