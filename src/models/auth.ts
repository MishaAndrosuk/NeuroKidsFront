export interface User {
  id: number
  email: string
  first_name: string
  last_name: string
  full_name: string
  level: number
  coins: number
  total_rewards: number
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginResponse {
  success: boolean
  user: User
  tokens: {
    access: string
    refresh: string
  }
}

export interface TokenRefreshResponse {
  access: string
}
