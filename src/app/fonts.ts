// The next/font export name is fixed by Google Fonts.
// eslint-disable-next-line camelcase
import { Figtree, IBM_Plex_Sans } from 'next/font/google'

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-ibm-plex-sans',
})

const figtree = Figtree({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-figtree',
})

/** Font variables that `@fradelli/ui` reads for text and headings. */
export const fontVariables = `${ibmPlexSans.variable} ${figtree.variable}`
