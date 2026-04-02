import React from 'react'
import './Placeholder.css'

interface PlaceholderProps {
  title: string
}

const Placeholder: React.FC<PlaceholderProps> = ({ title }) => {
  return (
    <div className="placeholder-page">
      <h1>{title}</h1>
      <p>Сторінка в розробці</p>
    </div>
  )
}

export default Placeholder
