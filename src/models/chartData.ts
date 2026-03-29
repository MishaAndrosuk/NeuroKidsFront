export interface ChartDataPoint {
  date: string
  beforeReading: number
  progressAfterReading: number
  regressAfterReading: number
  comprehension: number
}

export interface ReadingMetric {
  label: string
  value: string
  variant: 'purple' | 'red' | 'green'
}

// Дані для нового користувача - мінімальний прогрес
export const chartData: ChartDataPoint[] = [
  {
    date: '18.03.26',
    beforeReading: 0,
    progressAfterReading: 0,
    regressAfterReading: 0,
    comprehension: 0
  },
  {
    date: '25.03.26',
    beforeReading: 0,
    progressAfterReading: 0,
    regressAfterReading: 0,
    comprehension: 0
  }
]

// Метрики для нового користувача
export const readingMetrics: ReadingMetric[] = [
  {
    label: 'Попередній результат:',
    value: '0 сл/хв',
    variant: 'purple'
  },
  {
    label: 'Новий результат:',
    value: '0 сл/хв',
    variant: 'red'
  },
  {
    label: 'Прогрес:',
    value: '0 сл/хв',
    variant: 'purple'
  },
  {
    label: 'Рівень розуміння:',
    value: '0%',
    variant: 'purple'
  }
]

export interface LegendItem {
  color: string
  label: string
  isDashed?: boolean
}

export const chartLegend: LegendItem[] = [
  {
    color: '#8b5cf6',
    label: 'Перед початком читання'
  },
  {
    color: '#10b981',
    label: 'Прогрес після читання'
  },
  {
    color: '#ef4444',
    label: 'Регрес після читання'
  },
  {
    color: '#ec4899',
    label: 'Рівень розуміння',
    isDashed: true
  }
]
