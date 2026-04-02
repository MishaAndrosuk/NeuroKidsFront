import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useAppSelector } from '@/redux/hooks'
import Sidebar from '@/components/Sidebar/Sidebar'
import { routes } from '@/routes'
import './AdminLayout.css'

const AdminLayout: React.FC = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth)

  if (!isAuthenticated) {
    return <Navigate to={routes.PUBLIC.LOGIN} replace />
  }

  return (
    <div className="account-dashboard">
      <Sidebar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
