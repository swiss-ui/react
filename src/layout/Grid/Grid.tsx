// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef, type HTMLAttributes, type CSSProperties } from 'react'

export type GridProps = HTMLAttributes<HTMLDivElement> & {
  cols?: number
  gap?: string | number
  align?: CSSProperties['alignItems']
}

export type GridItemProps = HTMLAttributes<HTMLDivElement> & {
  colSpan?: number
  rowSpan?: number
}

export const Grid = forwardRef<HTMLDivElement, GridProps>(
  ({ cols = 12, gap = 'var(--swiss-spacing-4)', align, style, ...props }, ref) => {
    const computedStyle: CSSProperties = {
      display: 'grid',
      gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
      gap: typeof gap === 'number' ? `${gap}px` : gap,
      ...(align ? { alignItems: align } : {}),
      ...style,
    }
    return <div ref={ref} style={computedStyle} {...props} />
  }
)

Grid.displayName = 'Grid'

export const GridItem = forwardRef<HTMLDivElement, GridItemProps>(
  ({ colSpan, rowSpan, style, ...props }, ref) => {
    const computedStyle: CSSProperties = {
      ...(colSpan ? { gridColumn: `span ${colSpan} / span ${colSpan}` } : {}),
      ...(rowSpan ? { gridRow: `span ${rowSpan} / span ${rowSpan}` } : {}),
      ...style,
    }
    return <div ref={ref} style={computedStyle} {...props} />
  }
)

GridItem.displayName = 'GridItem'
