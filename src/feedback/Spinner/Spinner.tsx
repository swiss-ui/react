// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef, type SVGAttributes, type CSSProperties } from 'react'

type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export type SpinnerProps = Omit<SVGAttributes<SVGSVGElement>, 'color'> & {
  size?: SpinnerSize
  color?: string
  label?: string
}

const sizeMap: Record<SpinnerSize, number> = {
  xs: 12,
  sm: 16,
  md: 24,
  lg: 32,
  xl: 48,
}

export const Spinner = forwardRef<SVGSVGElement, SpinnerProps>(
  ({ size = 'md', color = 'currentColor', label = 'Loading', style, ...props }, ref) => {
    const px = sizeMap[size]

    const spinnerStyle: CSSProperties = {
      animation: 'swiss-spin 0.75s linear infinite',
      ...style,
    }

    return (
      <svg
        ref={ref}
        role="status"
        aria-label={label}
        width={px}
        height={px}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        style={spinnerStyle}
        data-component="spinner"
        data-size={size}
        {...props}
      >
        <path d="M12 2v4" opacity="1" />
        <path d="M16.24 7.76l2.83-2.83" opacity="0.875" />
        <path d="M18 12h4" opacity="0.75" />
        <path d="M16.24 16.24l2.83 2.83" opacity="0.625" />
        <path d="M12 18v4" opacity="0.5" />
        <path d="M4.93 19.07l2.83-2.83" opacity="0.375" />
        <path d="M2 12h4" opacity="0.25" />
        <path d="M4.93 4.93l2.83 2.83" opacity="0.125" />
      </svg>
    )
  }
)

Spinner.displayName = 'Spinner'
