// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef } from 'react'
import { Alert, type AlertProps } from '../feedback/Alert'

export const StyledAlert = forwardRef<HTMLDivElement, AlertProps>(
  ({ className, ...props }, ref) => (
    <Alert ref={ref} className={['swiss-alert', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledAlert.displayName = 'StyledAlert'
