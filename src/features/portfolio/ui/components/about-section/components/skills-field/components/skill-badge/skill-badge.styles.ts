export const skillBadgeStyles = {
  item: 'group absolute top-0 left-0 z-10 flex h-[120px] w-[120px] items-center justify-center',
  badge:
    'bg-surface shadow-sm flex h-20 w-20 items-center justify-center rounded-xl border text-primary transition duration-150 ease-in-out group-hover:-translate-y-1 group-hover:scale-102 group-hover:opacity-100 data-[is-organized=false]:opacity-30 data-[is-organized=true]:opacity-100',
  icon: 'group-hover:hidden',
  name: 'hidden text-xs group-hover:block',
} as const
