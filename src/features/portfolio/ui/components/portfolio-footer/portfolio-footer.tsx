import { portfolioFooterStyles as styles } from './portfolio-footer.styles'
import type { PortfolioFooterProps } from './portfolio-footer.types'

export function PortfolioFooter({ name }: PortfolioFooterProps) {
  return (
    <footer className={styles.root}>
      <p>
        © {new Date().getFullYear()} {name}
      </p>
    </footer>
  )
}
