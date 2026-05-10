// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef, type HTMLAttributes, type ButtonHTMLAttributes } from 'react'
import {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownLabel,
  type DropdownProps,
  type DropdownItemProps,
} from '../overlay/Dropdown'

export function StyledDropdown(props: DropdownProps) {
  return <Dropdown {...props} />
}

export const StyledDropdownTrigger = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, ...props }, ref) => (
    <DropdownTrigger ref={ref} className={['swiss-dropdown-trigger', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledDropdownTrigger.displayName = 'StyledDropdownTrigger'

export const StyledDropdownContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <DropdownContent ref={ref} className={['swiss-dropdown-content', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledDropdownContent.displayName = 'StyledDropdownContent'

export const StyledDropdownItem = forwardRef<HTMLButtonElement, DropdownItemProps>(
  ({ className, ...props }, ref) => (
    <DropdownItem ref={ref} className={['swiss-dropdown-item', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledDropdownItem.displayName = 'StyledDropdownItem'

export const StyledDropdownSeparator = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <DropdownSeparator ref={ref} className={['swiss-dropdown-separator', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledDropdownSeparator.displayName = 'StyledDropdownSeparator'

export const StyledDropdownLabel = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <DropdownLabel ref={ref} className={['swiss-dropdown-label', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledDropdownLabel.displayName = 'StyledDropdownLabel'
