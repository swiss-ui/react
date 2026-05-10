// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef } from 'react'
import { Checkbox, type CheckboxProps } from '../controls/Checkbox'

export const StyledCheckbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, ...props }, ref) => (
    <Checkbox ref={ref} className={['swiss-checkbox', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledCheckbox.displayName = 'StyledCheckbox'
