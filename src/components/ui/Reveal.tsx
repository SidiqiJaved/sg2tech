import type { ElementType, ReactNode } from 'react'

interface Props {
  children: ReactNode
  as?: ElementType
  delay?: number
  className?: string
}

/** Plain wrapper. Text is never hidden or animated in on scroll. */
export function Reveal({ children, as: Tag = 'div', className }: Props) {
  return <Tag className={className}>{children}</Tag>
}
