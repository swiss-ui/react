// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef, useId, type SelectHTMLAttributes } from 'react'

export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> & {
  size?: 'sm' | 'md' | 'lg'
  invalid?: boolean
  placeholder?: string
  describedBy?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ size = 'md', invalid = false, placeholder, describedBy, id, children, ...props }, ref) => {
    const generatedId = useId()
    const inputId = id ?? generatedId

    return (
      <select
        ref={ref}
        id={inputId}
        data-size={size}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {children}
      </select>
    )
  }
)

Select.displayName = 'Select'
