// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef } from 'react'
import { Spinner, type SpinnerProps } from '../feedback/Spinner'

export const StyledSpinner = forwardRef<SVGSVGElement, SpinnerProps>(
  ({ className, ...props }, ref) => (
    <Spinner ref={ref} className={['swiss-spinner', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledSpinner.displayName = 'StyledSpinner'
