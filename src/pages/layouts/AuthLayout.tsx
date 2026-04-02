import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useAppSelector } from '@/redux/hooks'
import { routes } from '@/routes'

const AuthLayout: React.FC = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth)

  if (isAuthenticated) {
    return <Navigate to={routes.PRIVATE.DASHBOARD} replace />
  }

  return <Outlet />
}

export default AuthLayout
