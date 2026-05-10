// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef, type HTMLAttributes } from 'react'

type BadgeVariant = 'solid' | 'outline' | 'subtle'
type BadgeColor = 'neutral' | 'primary' | 'success' | 'warning' | 'error' | 'info'

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant
  color?: BadgeColor
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'subtle', color = 'neutral', ...props }, ref) => {
    return (
      <span
        ref={ref}
        data-component="badge"
        data-variant={variant}
        data-color={color}
        {...props}
      />
    )
  }
)

Badge.displayName = 'Badge'
