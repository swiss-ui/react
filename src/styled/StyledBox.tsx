// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { type ElementType } from 'react'
import { Box, type BoxProps } from '../primitives/Box'

export const StyledBox = function <E extends ElementType = 'div'>({
  className,
  ...props
}: BoxProps<E>) {
  return (
    <Box
      className={['swiss-box', className].filter(Boolean).join(' ')}
      {...(props as any)}
    />
  )
} as unknown as typeof Box
