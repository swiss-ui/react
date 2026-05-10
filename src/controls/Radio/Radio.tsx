// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import {
  forwardRef,
  useId,
  createContext,
  useContext,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type HTMLAttributes,
} from 'react'

type RadioGroupContextValue = {
  name?: string
  value?: string
  onChange?: (value: string) => void
  orientation: 'horizontal' | 'vertical'
}

const RadioGroupContext = createContext<RadioGroupContextValue>({
  orientation: 'vertical',
})

export type RadioGroupProps = HTMLAttributes<HTMLDivElement> & {
  name?: string
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  orientation?: 'horizontal' | 'vertical'
}

export function RadioGroup({ name, value, onChange, orientation = 'vertical', children, ...props }: RadioGroupProps) {
  return (
    <RadioGroupContext.Provider value={{ name, value, onChange, orientation }}>
      <div
        role="radiogroup"
        data-orientation={orientation}
        style={{ display: 'flex', flexDirection: orientation === 'horizontal' ? 'row' : 'column' }}
        {...props}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  )
}

export type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  invalid?: boolean
  children?: ReactNode
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ invalid = false, children, id, value, onChange, checked, ...props }, ref) => {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const ctx = useContext(RadioGroupContext)

    const isChecked = ctx.value !== undefined ? ctx.value === value : checked

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      if (ctx.onChange && value !== undefined) ctx.onChange(String(value))
      onChange?.(e)
    }

    return (
      <label htmlFor={inputId} data-component="radio">
        <input
          ref={ref}
          id={inputId}
          type="radio"
          name={ctx.name ?? props.name}
          value={value}
          checked={isChecked}
          aria-invalid={invalid || undefined}
          onChange={handleChange}
          {...props}
        />
        {children && <span data-slot="label">{children}</span>}
      </label>
    )
  }
)

Radio.displayName = 'Radio'
