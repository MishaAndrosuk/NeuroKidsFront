import { ChartDataPoint } from './chartData'
import { formatChartDate, getDatesBetween } from './dateUtils'

/**
 * Генерує дані для графіка на основі діапазону дат
 * Для нового користувача всі значення = 0
 */
export function generateChartData(startDate: Date, endDate: Date): ChartDataPoint[] {
  const dates = getDatesBetween(startDate, endDate, 10)

  return dates.map(date => ({
    date: formatChartDate(date),
    beforeReading: 0,
    progressAfterReading: 0,
    regressAfterReading: 0,
    comprehension: 0
  }))
}

/**
 * Генерує тестові дані для графіка (для демонстрації)
 */
export function generateMockChartData(startDate: Date, endDate: Date): ChartDataPoint[] {
  const dates = getDatesBetween(startDate, endDate, 10)

  return dates.map((date, index) => {
    // Генеруємо реалістичні значення для демонстрації
    const baseSpeed = 20 + Math.random() * 20
    const progress = Math.random() * 15
    const regress = Math.random() * 5
    const comprehension = 60 + Math.random() * 40

    return {
      date: formatChartDate(date),
      beforeReading: Math.round(baseSpeed),
      progressAfterReading: Math.round(progress),
      regressAfterReading: Math.round(regress),
      comprehension: Math.round(comprehension)
    }
  })
}
