import DashboardHeader from '@/components/Dashboard/DashboardHeader'
import ReadingProgressCard from '@/components/Dashboard/ReadingProgressCard'
import StatsColumn from '@/components/StatCards/StatsColumn'
import CoursesSection from '@/components/Courses/CoursesSection'

export default function AccountDashboard() {
  return (
    <>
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
    </>
  )
}
