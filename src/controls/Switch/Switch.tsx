// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef, useId, useState, type ChangeEvent, type InputHTMLAttributes, type ReactNode } from 'react'

export type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  children?: ReactNode
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ checked, defaultChecked, onChange, children, id, disabled, ...props }, ref) => {
    const generatedId = useId()
    const inputId = id ?? generatedId

    const [internalChecked, setInternalChecked] = useState(defaultChecked ?? false)
    const isControlled = checked !== undefined
    const isChecked = isControlled ? checked : internalChecked

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) setInternalChecked(e.target.checked)
      onChange?.(e.target.checked)
    }

    return (
      <label htmlFor={inputId} data-component="switch">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          role="switch"
          aria-checked={isChecked}
          checked={isChecked}
          disabled={disabled}
          onChange={handleChange}
          {...props}
        />
        {children && <span data-slot="label">{children}</span>}
      </label>
    )
  }
)

Switch.displayName = 'Switch'
