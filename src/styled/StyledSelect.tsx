// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef } from 'react'
import { Select, type SelectProps } from '../controls/Select'

export const StyledSelect = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, ...props }, ref) => (
    <Select ref={ref} className={['swiss-select', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledSelect.displayName = 'StyledSelect'
