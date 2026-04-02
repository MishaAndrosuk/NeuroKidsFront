import { useState, useMemo } from 'react'
import { Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line, ComposedChart } from 'recharts'
import DateRangePicker from '../DateRangePicker/DateRangePicker'
import { readingMetrics, chartLegend } from '@/models/chartData'
import { getCurrentMonthRange } from '@/common/utils/dateUtils'
import { generateChartData, generateMockChartData } from '@/common/utils/chartDataGenerator'
import './ReadingProgressCard.css'

export default function ReadingProgressCard() {
  const initialRange = getCurrentMonthRange()
  const [startDate, setStartDate] = useState(initialRange.startDate)
  const [endDate, setEndDate] = useState(initialRange.endDate)

  // Генеруємо дані графіка на основі обраного діапазону
  // Для демонстрації можна використати generateMockChartData замість generateChartData
  const chartData = useMemo(() => {
    return generateMockChartData(startDate, endDate) // Для демонстрації з даними
    return generateChartData(startDate, endDate) // Для нового користувача (всі 0)
  }, [startDate, endDate])

  const handleRangeChange = (newStartDate: Date, newEndDate: Date) => {
    setStartDate(newStartDate)
    setEndDate(newEndDate)
    // Тут можна додати логіку для завантаження нових даних з API
    console.log('Новий діапазон:', newStartDate, newEndDate)
  }

  return (
    <div className="reading-progress-card">
      <div className="card-header">
        <h2 className="card-title">Прогрес читання</h2>
        <DateRangePicker
          startDate={startDate}
          endDate={endDate}
          onRangeChange={handleRangeChange}
        />
      </div>

      <div className="summary-banner">
        {readingMetrics.map((metric, index) => (
          <div key={index} className="metric-item">
            <span className="metric-label">{metric.label}</span>
            <span className={`metric-badge ${metric.variant}`}>{metric.value}</span>
          </div>
        ))}
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="date"
              stroke="#6b7280"
              tick={{ fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis
              stroke="#6b7280"
              tick={{ fontSize: 12 }}
              label={{ value: 'слів', angle: -90, position: 'insideLeft' }}
              ticks={[0, 15, 30, 45, 60]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="beforeReading" fill="#8b5cf6" name="Перед початком читання" />
            <Bar dataKey="progressAfterReading" fill="#10b981" name="Прогрес після читання" />
            <Bar dataKey="regressAfterReading" fill="#ef4444" name="Регрес після читання" />
            <Line
              type="monotone"
              dataKey="comprehension"
              stroke="#ec4899"
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Рівень розуміння"
              dot={{ fill: '#ec4899', r: 4 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-legend">
        {chartLegend.map((item, index) => (
          <div key={index} className="legend-item">
            <span
              className={`legend-dot ${item.isDashed ? 'dashed' : ''}`}
              style={item.isDashed ? { borderColor: item.color } : { backgroundColor: item.color }}
            ></span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
