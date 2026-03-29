export interface StatCardData {
  id: string
  title: string
  value?: string | number
  icon: string
  variant: 'light-purple' | 'dark-purple' | 'light' | 'dark'
  showClock?: boolean
}

// Статистичні картки для нового користувача
export const statsCards: StatCardData[] = [
  {
    id: 'level',
    title: 'Рівень',
    value: '1',
    icon: '⭐',
    variant: 'light-purple'
  },
  {
    id: 'coins',
    title: 'Монети',
    value: '0',
    icon: '🪙',
    variant: 'dark-purple'
  },
  {
    id: 'rewards',
    title: 'Нагороди',
    value: '0',
    icon: '🚀',
    variant: 'light'
  },
  {
    id: 'maps',
    title: 'Мапи',
    icon: '🌍',
    variant: 'dark',
    showClock: true
  }
]
