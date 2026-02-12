import { createTRPCProxyClient, httpBatchLink } from '@trpc/client'
import { transformer } from './transformer'

// Type placeholder - will be replaced with actual AppRouter type from @yangflow/trpc
type AppRouter = any

function getBaseUrl() {
  if (typeof window !== 'undefined') {
    return '' // browser should use relative url
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}` // SSR should use vercel url
  }
  return `http://localhost:${process.env.PORT ?? 3000}` // dev SSR should use localhost
}

function getApiUrl() {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL
  }
  return getBaseUrl()
}

export function createTRPCClient() {
  return createTRPCProxyClient<AppRouter>({
    links: [
      httpBatchLink({
        url: `${getApiUrl()}/api/trpc`,
        transformer,
      }),
    ],
  })
}

// React-specific client using @trpc/react-query
import { createTRPCReact } from '@trpc/react-query'

export const trpc = createTRPCReact<AppRouter>()