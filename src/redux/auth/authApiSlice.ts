import { apiSlice } from '@/redux/api/apiSlice'
import type { LoginCredentials, LoginResponse, User } from '@/models/auth'
import { ACCESS_TOKEN, REFRESH_TOKEN, USER_KEY } from '@/common/constants/auth.constants'
import { routes } from '@/routes'

export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, LoginCredentials>({
      query: (credentials) => ({
        url: routes.API.LOGIN,
        method: 'POST',
        body: credentials,
      }),
      onQueryStarted: async (_credentials, { queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled
          if (data.success) {
            localStorage.setItem(ACCESS_TOKEN, data.tokens.access)
            localStorage.setItem(REFRESH_TOKEN, data.tokens.refresh)
            localStorage.setItem(USER_KEY, JSON.stringify(data.user))
          }
        } catch {
          // помилка обробляється в компоненті
        }
      },
    }),

    getProfile: build.query<User, void>({
      query: () => routes.API.PROFILE,
      providesTags: ['User'],
      onQueryStarted: async (_arg, { queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled
          localStorage.setItem(USER_KEY, JSON.stringify(data))
        } catch {
          // помилка обробляється в компоненті
        }
      },
    }),
  }),
})

export const { useLoginMutation, useGetProfileQuery } = authApiSlice
