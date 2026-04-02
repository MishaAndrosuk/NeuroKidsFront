import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { User } from '@/models/auth'
import { ACCESS_TOKEN, USER_KEY } from '@/common/constants/auth.constants'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

const storedUser = localStorage.getItem(USER_KEY)

const initialState: AuthState = {
  user: storedUser ? (JSON.parse(storedUser) as User) : null,
  isAuthenticated: !!localStorage.getItem(ACCESS_TOKEN),
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload
      state.isAuthenticated = true
    },
    logout: (state) => {
      localStorage.removeItem(ACCESS_TOKEN)
      localStorage.removeItem('refreshToken')
      localStorage.removeItem(USER_KEY)
      state.user = null
      state.isAuthenticated = false
    },
  },
})

export const { setUser, logout } = authSlice.actions
export default authSlice.reducer
