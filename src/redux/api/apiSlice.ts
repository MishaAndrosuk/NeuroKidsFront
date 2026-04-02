import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query'
import { ACCESS_TOKEN, REFRESH_TOKEN, USER_KEY } from '@/common/constants/auth.constants'
import type { TokenRefreshResponse } from '@/models/auth'
import { routes } from '@/routes'

const baseQuery = fetchBaseQuery({
  baseUrl: routes.API.BASE,
  prepareHeaders: (headers) => {
    const token = localStorage.getItem(ACCESS_TOKEN)
    if (token) {
      headers.set('Authorization', `Bearer ${token}`)
    }
    return headers
  },
})

const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions
) => {
  let result = await baseQuery(args, api, extraOptions)

  if (result.error?.status === 401) {
    const refreshToken = localStorage.getItem(REFRESH_TOKEN)
    const refreshResult = await baseQuery(
      { url: routes.API.TOKEN_REFRESH, method: 'POST', body: { refresh: refreshToken } },
      api,
      extraOptions
    )

    if (refreshResult.data) {
      const { access } = refreshResult.data as TokenRefreshResponse
      localStorage.setItem(ACCESS_TOKEN, access)
      result = await baseQuery(args, api, extraOptions)
    } else {
      localStorage.removeItem(ACCESS_TOKEN)
      localStorage.removeItem(REFRESH_TOKEN)
      localStorage.removeItem(USER_KEY)
      window.location.href = routes.PUBLIC.LOGIN
    }
  }

  return result
}

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['User'],
  endpoints: () => ({}),
})
