// Центральний файл для експорту всіх даних

// Навігація
export { navItems } from './navigation'
export type { NavItem } from './navigation'

// Курси
export { courses } from './courses'
export type { Course } from './courses'

// Статистичні картки
export { statsCards } from './stats'
export type { StatCardData } from './stats'

// Дані графіка
export { chartData, readingMetrics, chartLegend } from './chartData'
export type { ChartDataPoint, ReadingMetric, LegendItem } from './chartData'

// Утиліти для дат та константи
export { formatDateRange, getCurrentMonthRange, getLastNDaysRange, MONTH_NAMES_UA, WEEKDAY_NAMES_SHORT_UA, formatChartDate, getDatesBetween } from './dateUtils'
export type { DateRange } from './dateUtils'

// Генератор даних для графіка
export { generateChartData, generateMockChartData } from './chartDataGenerator'
