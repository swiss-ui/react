// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef, type HTMLAttributes, type CSSProperties } from 'react'

type FlexAlign = 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline'
type FlexJustify = 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly'

export type StackProps = HTMLAttributes<HTMLDivElement> & {
  gap?: string | number
  align?: FlexAlign
  justify?: FlexJustify
}

export const Stack = forwardRef<HTMLDivElement, StackProps>(
  ({ gap = 'var(--swiss-spacing-4)', align, justify, style, ...props }, ref) => {
    const computedStyle: CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: typeof gap === 'number' ? `${gap}px` : gap,
      ...(align ? { alignItems: align } : {}),
      ...(justify ? { justifyContent: justify } : {}),
      ...style,
    }
    return <div ref={ref} style={computedStyle} {...props} />
  }
)

Stack.displayName = 'Stack'
