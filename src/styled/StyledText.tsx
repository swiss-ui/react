// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { type ElementType } from 'react'
import { Text, type TextProps } from '../primitives/Text'

export const StyledText = function <E extends ElementType = 'p'>({
  className,
  ...props
}: TextProps<E>) {
  return (
    <Text
      className={['swiss-text', className].filter(Boolean).join(' ')}
      {...(props as any)}
    />
  )
} as unknown as typeof Text
