import { Home, BookOpen, Gauge, TrendingUp, Trophy, Bot, HelpCircle, LucideIcon } from 'lucide-react'

export interface NavItem {
  id: string
  label: string
  icon: LucideIcon
  active?: boolean
}

export const navItems: NavItem[] = [
  { id: 'overview', label: 'Огляд', icon: Home, active: true },
  { id: 'learning', label: 'Навчання', icon: BookOpen },
  { id: 'speed', label: 'Швидкість читання', icon: Gauge },
  { id: 'progress', label: 'Досвід та прогрес', icon: TrendingUp },
  { id: 'rewards', label: 'Нагороди та монети', icon: Trophy },
  { id: 'assistant', label: 'Особистий помічник', icon: Bot },
  { id: 'help', label: 'Допомога', icon: HelpCircle },
]
