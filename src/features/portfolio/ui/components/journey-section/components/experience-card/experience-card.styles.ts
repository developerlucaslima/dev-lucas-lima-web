export const experienceCardStyles = {
  card: 'max-w-none',
  date: 'text-sm text-foreground/70',
  company: 'text-base',
  role: 'text-sm font-medium text-primary',
  summary: 'fd-text-body text-foreground/85',
  details: 'border-t border-border pt-4',
  trigger: 'group/trigger -ml-2',
  chevron: 'transition-transform group-data-panel-open/trigger:rotate-90',
  contributions:
    'mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-foreground/80',
  link: 'h-auto self-start px-0 text-left whitespace-normal',
} as const
