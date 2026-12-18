import { createAuthClient } from 'better-auth/svelte'
import { PUBLIC_AUTH_URL } from '$app/env/public'

export const authClient = createAuthClient({
  baseURL: PUBLIC_AUTH_URL,
  fetchOptions: {
    credentials: 'include',
  },
})
