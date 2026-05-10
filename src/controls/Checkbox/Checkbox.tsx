// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef, useId, useEffect, useRef, type InputHTMLAttributes, type MutableRefObject, type RefCallback, type ReactNode } from 'react'

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  indeterminate?: boolean
  invalid?: boolean
  children?: ReactNode
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ indeterminate = false, invalid = false, children, id, ...props }, ref) => {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const internalRef = useRef<HTMLInputElement | null>(null)

    const setRef = (node: HTMLInputElement | null) => {
      internalRef.current = node
      if (typeof ref === 'function') (ref as RefCallback<HTMLInputElement>)(node)
      else if (ref) (ref as MutableRefObject<HTMLInputElement | null>).current = node
    }

    useEffect(() => {
      if (internalRef.current) {
        internalRef.current.indeterminate = indeterminate
      }
    }, [indeterminate])

    return (
      <label htmlFor={inputId} data-component="checkbox">
        <input
          ref={setRef}
          id={inputId}
          type="checkbox"
          aria-invalid={invalid || undefined}
          data-indeterminate={indeterminate || undefined}
          {...props}
        />
        {children && <span data-slot="label">{children}</span>}
      </label>
    )
  }
)

Checkbox.displayName = 'Checkbox'
