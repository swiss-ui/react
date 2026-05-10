// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'

type AlertVariant = 'info' | 'success' | 'warning' | 'error'

export type AlertProps = HTMLAttributes<HTMLDivElement> & {
  variant?: AlertVariant
  icon?: ReactNode
  title?: ReactNode
  description?: ReactNode
  actions?: ReactNode
}

const roleMap: Record<AlertVariant, string> = {
  info: 'status',
  success: 'status',
  warning: 'alert',
  error: 'alert',
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  ({ variant = 'info', icon, title, description, actions, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        role={roleMap[variant]}
        data-component="alert"
        data-variant={variant}
        {...props}
      >
        {icon && <span data-slot="icon" aria-hidden="true">{icon}</span>}
        <div data-slot="content">
          {title && <div data-slot="title">{title}</div>}
          {description && <div data-slot="description">{description}</div>}
          {children}
        </div>
        {actions && <div data-slot="actions">{actions}</div>}
      </div>
    )
  }
)

Alert.displayName = 'Alert'
