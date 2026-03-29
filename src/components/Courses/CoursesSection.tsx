import CourseRow from './CourseRow'
import { courses } from '../../models/courses'
import './CoursesSection.css'

export default function CoursesSection() {
  return (
    <section className="courses-section">
      <div className="courses-header">
        <h2 className="courses-title">Мої курси</h2>
        <a href="#" className="view-all-link">
          Дивитися всі 0
        </a>
      </div>

      <div className="courses-table-header">
        <div className="header-column">Назва курсу</div>
        <div className="header-column">Пройдено:</div>
        <div className="header-column">Переглянути та стартувати</div>
      </div>

      <div className="courses-list">
        {courses.map((course) => (
          <CourseRow
            key={course.id}
            name={course.name}
            progress={course.progress}
          />
        ))}
      </div>
    </section>
  )
}
