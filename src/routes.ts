import { Home, BookOpen, Gauge, TrendingUp, Trophy, Bot, HelpCircle, type LucideIcon } from 'lucide-react'

export const routes = {
  PUBLIC: {
    LOGIN: '/login',
  },
  PRIVATE: {
    DASHBOARD: '/',
    PROFILE: '/profile',
    LEARNING: '/learning',
    SPEED: '/speed',
    PROGRESS: '/progress',
    REWARDS: '/rewards',
    ASSISTANT: '/assistant',
    HELP: '/help',
  },
  API: {
    BASE: 'http://localhost:8000/api',
    LOGIN: '/users/login/',
    PROFILE: '/users/profile/',
    TOKEN_REFRESH: '/users/token/refresh/',
  },
} as const

export interface NavItem {
  id: string
  label: string
  icon: LucideIcon
  route: string
}

export const navItems: NavItem[] = [
  { id: 'overview', label: 'Огляд', icon: Home, route: routes.PRIVATE.DASHBOARD },
  { id: 'learning', label: 'Навчання', icon: BookOpen, route: routes.PRIVATE.LEARNING },
  { id: 'speed', label: 'Швидкість читання', icon: Gauge, route: routes.PRIVATE.SPEED },
  { id: 'progress', label: 'Досвід та прогрес', icon: TrendingUp, route: routes.PRIVATE.PROGRESS },
  { id: 'rewards', label: 'Нагороди та монети', icon: Trophy, route: routes.PRIVATE.REWARDS },
  { id: 'assistant', label: 'Особистий помічник', icon: Bot, route: routes.PRIVATE.ASSISTANT },
  { id: 'help', label: 'Допомога', icon: HelpCircle, route: routes.PRIVATE.HELP },
]
