// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef, createElement, type HTMLAttributes, type CSSProperties } from 'react'

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6
type HeadingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
type HeadingWeight = 'regular' | 'medium' | 'semibold' | 'bold'

export type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  level?: HeadingLevel
  size?: HeadingSize
  weight?: HeadingWeight
  align?: CSSProperties['textAlign']
  as?: `h${HeadingLevel}`
}

const sizeVarMap: Record<HeadingSize, string> = {
  xs: 'var(--swiss-font-size-sm)',
  sm: 'var(--swiss-font-size-md)',
  md: 'var(--swiss-font-size-lg)',
  lg: 'var(--swiss-font-size-xl)',
  xl: 'var(--swiss-font-size-2xl)',
  '2xl': 'var(--swiss-font-size-3xl)',
  '3xl': 'var(--swiss-font-size-4xl)',
}

const weightMap: Record<HeadingWeight, string> = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
}

export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ as, level = 2, size, weight = 'bold', align, style, ...props }, ref) => {
    const tag = as ?? (`h${level}` as `h${HeadingLevel}`)

    const computedStyle: CSSProperties = {
      ...(size ? { fontSize: sizeVarMap[size] } : {}),
      fontWeight: weightMap[weight],
      ...(align ? { textAlign: align } : {}),
      ...style,
    }

    return createElement(tag, { ref, style: computedStyle, ...props })
  }
)

Heading.displayName = 'Heading'
