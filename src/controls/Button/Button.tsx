// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef, type ElementType, type ReactNode } from 'react'
import type { PolymorphicProps, PolymorphicRef } from '../../types'

type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'link'
type ButtonSize = 'sm' | 'md' | 'lg'

type OwnProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  disabled?: boolean
}

export type ButtonProps<E extends ElementType = 'button'> = PolymorphicProps<E, OwnProps>

function ButtonInner<E extends ElementType = 'button'>(
  { as, variant = 'solid', size = 'md', loading = false, leftIcon, rightIcon, disabled, children, ...props }: ButtonProps<E>,
  ref: PolymorphicRef<E>
) {
  const Component = (as ?? 'button') as ElementType
  const isDisabled = disabled || loading

  const buttonProps = {
    ref,
    disabled: Component === 'button' ? isDisabled : undefined,
    'aria-disabled': Component !== 'button' ? isDisabled : undefined,
    'data-variant': variant,
    'data-size': size,
    'data-loading': loading || undefined,
    ...props,
  }

  return (
    <Component {...buttonProps}>
      {leftIcon && !loading && <span aria-hidden="true">{leftIcon}</span>}
      {loading && (
        <span aria-hidden="true" style={{ display: 'inline-flex' }}>
          <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>
        </span>
      )}
      <span>{children}</span>
      {rightIcon && !loading && <span aria-hidden="true">{rightIcon}</span>}
    </Component>
  )
}

export const Button = forwardRef(ButtonInner as any) as unknown as <E extends ElementType = 'button'>(
  props: ButtonProps<E> & { ref?: PolymorphicRef<E> }
) => JSX.Element
