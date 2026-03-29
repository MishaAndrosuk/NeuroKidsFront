import { ArrowRight } from 'lucide-react'
import './CourseRow.css'

interface CourseRowProps {
  name: string
  progress: number
}

export default function CourseRow({ name, progress }: CourseRowProps) {
  return (
    <div className="course-row">
      <div className="course-name">{name}</div>
      <div className="course-progress-area">
        <div className="progress-bar-container">
          <div className="progress-bar-track">
            <div
              className="progress-bar-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="progress-percent">{progress}%</span>
        </div>
      </div>
      <button className="course-action-button">
        <ArrowRight size={20} />
      </button>
    </div>
  )
}
