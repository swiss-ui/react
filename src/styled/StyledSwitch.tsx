// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef } from 'react'
import { Switch, type SwitchProps } from '../controls/Switch'

export const StyledSwitch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, ...props }, ref) => (
    <Switch ref={ref} className={['swiss-switch', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledSwitch.displayName = 'StyledSwitch'
