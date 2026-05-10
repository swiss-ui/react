// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef } from 'react'
import { Badge, type BadgeProps } from '../feedback/Badge'

export const StyledBadge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, ...props }, ref) => (
    <Badge ref={ref} className={['swiss-badge', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledBadge.displayName = 'StyledBadge'
