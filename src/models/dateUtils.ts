export interface DateRange {
  startDate: Date
  endDate: Date
}

/**
 * Назви місяців українською мовою
 */
export const MONTH_NAMES_UA = [
  'Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень',
  'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'
] as const

/**
 * Скорочені назви днів тижня
 */
export const WEEKDAY_NAMES_SHORT_UA = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'] as const

/**
 * Форматує діапазон дат у формат "Місяць день - місяць день, рік"
 * Наприклад: "Березень 1 - березень 29, 26"
 */
export function formatDateRange(startDate: Date, endDate: Date): string {
  const startMonth = MONTH_NAMES_UA[startDate.getMonth()]
  const startDay = startDate.getDate()

  const endMonth = MONTH_NAMES_UA[endDate.getMonth()]
  const endDay = endDate.getDate()

  const year = endDate.getFullYear() % 100 // Отримуємо останні 2 цифри року

  return `${startMonth} ${startDay} - ${endMonth.toLowerCase()} ${endDay}, ${year}`
}

/**
 * Повертає діапазон дат для поточного місяця
 */
export function getCurrentMonthRange(): DateRange {
  const now = new Date()
  const startDate = new Date(now.getFullYear(), now.getMonth(), 1)
  const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0) // Останній день місяця

  return { startDate, endDate }
}

/**
 * Повертає діапазон останніх N днів
 */
export function getLastNDaysRange(days: number): DateRange {
  const endDate = new Date()
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - days + 1)

  return { startDate, endDate }
}

/**
 * Форматує дату для відображення на графіку у форматі "дд.мм.рр"
 */
export function formatChartDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = String(date.getFullYear()).slice(-2)

  return `${day}.${month}.${year}`
}

/**
 * Генерує масив дат між початковою та кінцевою датою
 */
export function getDatesBetween(startDate: Date, endDate: Date, maxPoints: number = 10): Date[] {
  const dates: Date[] = []
  const totalDays = Math.floor((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))

  if (totalDays <= maxPoints) {
    // Якщо діапазон маленький, показуємо всі дні
    for (let i = 0; i <= totalDays; i++) {
      const date = new Date(startDate)
      date.setDate(startDate.getDate() + i)
      dates.push(date)
    }
  } else {
    // Якщо діапазон великий, рівномірно розподіляємо точки
    const step = totalDays / (maxPoints - 1)
    for (let i = 0; i < maxPoints; i++) {
      const date = new Date(startDate)
      date.setDate(startDate.getDate() + Math.round(i * step))
      dates.push(date)
    }
  }

  return dates
}
