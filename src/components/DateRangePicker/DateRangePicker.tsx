import { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react'
import { formatDateRange, MONTH_NAMES_UA, WEEKDAY_NAMES_SHORT_UA } from '@/common/utils/dateUtils'
import './DateRangePicker.css'

interface DateRangePickerProps {
  startDate: Date
  endDate: Date
  onRangeChange: (startDate: Date, endDate: Date) => void
}

export default function DateRangePicker({ startDate, endDate, onRangeChange }: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectingStart, setSelectingStart] = useState(true)
  const [tempStartDate, setTempStartDate] = useState<Date | null>(startDate)
  const [tempEndDate, setTempEndDate] = useState<Date | null>(endDate)
  const pickerRef = useRef<HTMLDivElement>(null)

  // Закриття при кліку поза календарем
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    return { daysInMonth, startingDayOfWeek }
  }

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
  }

  const handleDateClick = (day: number) => {
    const selectedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)

    if (selectingStart) {
      setTempStartDate(selectedDate)
      setTempEndDate(null)
      setSelectingStart(false)
    } else {
      if (tempStartDate && selectedDate < tempStartDate) {
        // Якщо кінцева дата менша за початкову, міняємо їх місцями
        setTempEndDate(tempStartDate)
        setTempStartDate(selectedDate)
      } else {
        setTempEndDate(selectedDate)
      }
    }
  }

  const handleApply = () => {
    if (tempStartDate && tempEndDate) {
      onRangeChange(tempStartDate, tempEndDate)
      setIsOpen(false)
      setSelectingStart(true)
    }
  }

  const handleCancel = () => {
    setTempStartDate(startDate)
    setTempEndDate(endDate)
    setIsOpen(false)
    setSelectingStart(true)
  }

  const isDateInRange = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    if (!tempStartDate || !tempEndDate) return false
    return date >= tempStartDate && date <= tempEndDate
  }

  const isDateSelected = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    if (tempStartDate && date.toDateString() === tempStartDate.toDateString()) return 'start'
    if (tempEndDate && date.toDateString() === tempEndDate.toDateString()) return 'end'
    return false
  }

  const renderCalendar = () => {
    const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth)
    const days = []

    // Порожні клітинки до початку місяця (неділя = 0, понеділок = 1)
    const adjustedStartDay = startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1
    for (let i = 0; i < adjustedStartDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>)
    }

    // Дні місяця
    for (let day = 1; day <= daysInMonth; day++) {
      const selected = isDateSelected(day)
      const inRange = isDateInRange(day)

      days.push(
        <div
          key={day}
          className={`calendar-day ${selected ? `selected ${selected}` : ''} ${inRange && !selected ? 'in-range' : ''}`}
          onClick={() => handleDateClick(day)}
        >
          {day}
        </div>
      )
    }

    return days
  }

  return (
    <div className="date-range-picker" ref={pickerRef}>
      <div className="period-selector" onClick={() => setIsOpen(!isOpen)}>
        <span>{formatDateRange(startDate, endDate)}</span>
        <ChevronDown size={16} />
      </div>

      {isOpen && (
        <div className="calendar-dropdown">
          <div className="calendar-header">
            <button onClick={handlePrevMonth} className="calendar-nav-btn">
              <ChevronLeft size={20} />
            </button>
            <span className="calendar-month">
              {MONTH_NAMES_UA[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </span>
            <button onClick={handleNextMonth} className="calendar-nav-btn">
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="calendar-weekdays">
            {WEEKDAY_NAMES_SHORT_UA.map((day) => (
              <div key={day} className="calendar-weekday">
                {day}
              </div>
            ))}
          </div>

          <div className="calendar-grid">{renderCalendar()}</div>

          <div className="calendar-presets">
            <button
              className="preset-btn"
              onClick={() => {
                const today = new Date()
                setTempStartDate(today)
                setTempEndDate(today)
                setSelectingStart(false)
              }}
            >
              Сьогодні
            </button>
            <button
              className="preset-btn"
              onClick={() => {
                const end = new Date()
                const start = new Date()
                start.setDate(start.getDate() - 6)
                setTempStartDate(start)
                setTempEndDate(end)
                setSelectingStart(false)
              }}
            >
              Останні 7 днів
            </button>
            <button
              className="preset-btn"
              onClick={() => {
                const end = new Date()
                const start = new Date()
                start.setDate(start.getDate() - 29)
                setTempStartDate(start)
                setTempEndDate(end)
                setSelectingStart(false)
              }}
            >
              Останні 30 днів
            </button>
            <button
              className="preset-btn"
              onClick={() => {
                const now = new Date()
                const start = new Date(now.getFullYear(), now.getMonth(), 1)
                const end = new Date(now.getFullYear(), now.getMonth() + 1, 0)
                setTempStartDate(start)
                setTempEndDate(end)
                setSelectingStart(false)
              }}
            >
              Поточний місяць
            </button>
          </div>



          <div className="calendar-actions">
            <button onClick={handleCancel} className="calendar-btn cancel">
              Скасувати
            </button>
            <button
              onClick={handleApply}
              className="calendar-btn apply"
              disabled={!tempStartDate || !tempEndDate}
            >
              Застосувати
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
