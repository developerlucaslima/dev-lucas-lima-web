import createMiddleware from 'next-intl/middleware'

import { routing } from './i18n/routing'

export default createMiddleware(routing)

export const config = {
  // Skips Next.js internals and files, which have a dot in the name.
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
}
