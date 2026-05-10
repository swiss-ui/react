// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef } from 'react'
import { Input, type InputProps } from '../controls/Input'

export const StyledInput = forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => (
    <Input ref={ref} className={['swiss-input', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledInput.displayName = 'StyledInput'
