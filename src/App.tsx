import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from '@/redux/store'
import { routes } from '@/routes'
import AuthLayout from '@/pages/layouts/AuthLayout'
import AdminLayout from '@/pages/layouts/AdminLayout'
import AccountDashboard from '@/pages/AccountDashboard/AccountDashboard'
import Login from '@/pages/Login/Login'
import Profile from '@/pages/Profile/Profile'
import Placeholder from '@/pages/Placeholder/Placeholder'

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route element={<AuthLayout />}>
            <Route path={routes.PUBLIC.LOGIN} element={<Login />} />
          </Route>

          <Route element={<AdminLayout />}>
            <Route path={routes.PRIVATE.DASHBOARD} element={<AccountDashboard />} />
            <Route path={routes.PRIVATE.PROFILE} element={<Profile />} />
            <Route path={routes.PRIVATE.LEARNING} element={<Placeholder title="Навчання" />} />
            <Route path={routes.PRIVATE.SPEED} element={<Placeholder title="Швидкість читання" />} />
            <Route path={routes.PRIVATE.PROGRESS} element={<Placeholder title="Досвід та прогрес" />} />
            <Route path={routes.PRIVATE.REWARDS} element={<Placeholder title="Нагороди та монети" />} />
            <Route path={routes.PRIVATE.ASSISTANT} element={<Placeholder title="Особистий помічник" />} />
            <Route path={routes.PRIVATE.HELP} element={<Placeholder title="Допомога" />} />
          </Route>

          <Route path="*" element={<Navigate to={routes.PRIVATE.DASHBOARD} replace />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  )
}

export default App
