// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef, type ElementType, type CSSProperties } from 'react'
import type { PolymorphicProps, PolymorphicRef } from '../../types'

type TextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold'
type TextAlign = 'left' | 'center' | 'right' | 'justify'

type OwnProps = {
  size?: TextSize
  weight?: TextWeight
  align?: TextAlign
  truncate?: boolean
}

export type TextProps<E extends ElementType = 'p'> = PolymorphicProps<E, OwnProps>

function TextInner<E extends ElementType = 'p'>(
  { as, size, weight, align, truncate, style, ...props }: TextProps<E>,
  ref: PolymorphicRef<E>
) {
  const Component = (as ?? 'p') as ElementType

  const sizeVarMap: Record<TextSize, string> = {
    xs: 'var(--swiss-font-size-xs)',
    sm: 'var(--swiss-font-size-sm)',
    md: 'var(--swiss-font-size-md)',
    lg: 'var(--swiss-font-size-lg)',
    xl: 'var(--swiss-font-size-xl)',
  }

  const weightVarMap: Record<TextWeight, string> = {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  }

  const computedStyle: CSSProperties = {
    ...(size ? { fontSize: sizeVarMap[size] } : {}),
    ...(weight ? { fontWeight: weightVarMap[weight] } : {}),
    ...(align ? { textAlign: align } : {}),
    ...(truncate ? { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } : {}),
    ...style,
  }

  return <Component ref={ref} style={computedStyle} {...props} />
}

export const Text = forwardRef(TextInner as any) as unknown as <E extends ElementType = 'p'>(
  props: TextProps<E> & { ref?: PolymorphicRef<E> }
) => JSX.Element
