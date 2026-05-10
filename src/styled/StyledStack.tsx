// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef } from 'react'
import { Stack, type StackProps } from '../layout/Stack'

export const StyledStack = forwardRef<HTMLDivElement, StackProps>(
  ({ className, ...props }, ref) => (
    <Stack ref={ref} className={['swiss-stack', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledStack.displayName = 'StyledStack'
