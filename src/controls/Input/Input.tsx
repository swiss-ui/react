// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react'

type InputSize = 'sm' | 'md' | 'lg'

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  size?: InputSize
  invalid?: boolean
  leftAddon?: ReactNode
  rightAddon?: ReactNode
  describedBy?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ size = 'md', invalid = false, leftAddon, rightAddon, describedBy, id, ...props }, ref) => {
    const generatedId = useId()
    const inputId = id ?? generatedId

    return (
      <div data-component="input-wrapper" data-size={size}>
        {leftAddon && <span data-slot="left-addon">{leftAddon}</span>}
        <input
          ref={ref}
          id={inputId}
          data-size={size}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          {...props}
        />
        {rightAddon && <span data-slot="right-addon">{rightAddon}</span>}
      </div>
    )
  }
)

Input.displayName = 'Input'
