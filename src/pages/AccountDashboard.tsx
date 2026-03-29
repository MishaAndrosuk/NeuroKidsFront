import Sidebar from '../components/Sidebar/Sidebar'
import DashboardHeader from '../components/Dashboard/DashboardHeader'
import ReadingProgressCard from '../components/Dashboard/ReadingProgressCard'
import StatsColumn from '../components/StatCards/StatsColumn'
import CoursesSection from '../components/Courses/CoursesSection'
import './AccountDashboard.css'

export default function AccountDashboard() {
  return (
    <div className="account-dashboard">
      <Sidebar />
      <main className="main-content">
        <DashboardHeader />

        <div className="dashboard-grid">
          <div className="dashboard-left">
            <ReadingProgressCard />
          </div>
          <div className="dashboard-right">
            <StatsColumn />
          </div>
        </div>

        <CoursesSection />
      </main>
    </div>
  )
}
