// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef, type ElementType } from 'react'
import type { PolymorphicProps, PolymorphicRef } from '../../types'

export type BoxProps<E extends ElementType = 'div'> = PolymorphicProps<E>

function BoxInner<E extends ElementType = 'div'>(
  { as, ...props }: BoxProps<E>,
  ref: PolymorphicRef<E>
) {
  const Component = (as ?? 'div') as ElementType
  return <Component ref={ref} {...props} />
}

export const Box = forwardRef(BoxInner as any) as unknown as <E extends ElementType = 'div'>(
  props: BoxProps<E> & { ref?: PolymorphicRef<E> }
) => JSX.Element
