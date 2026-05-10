// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import {
  createContext,
  useContext,
  useRef,
  useState,
  useId,
  useEffect,
  useCallback,
  forwardRef,
  type HTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
  type KeyboardEvent,
  type MutableRefObject,
  type RefCallback,
} from 'react'
import { createPortal } from 'react-dom'

type DropdownContextValue = {
  isOpen: boolean
  open: () => void
  close: () => void
  toggle: () => void
  triggerId: string
  contentId: string
  triggerRef: MutableRefObject<HTMLButtonElement | null>
  activeIndex: number
  setActiveIndex: (i: number) => void
  itemCount: MutableRefObject<number>
}

const DropdownContext = createContext<DropdownContextValue | null>(null)

function useDropdownContext() {
  const ctx = useContext(DropdownContext)
  if (!ctx) throw new Error('Dropdown compound components must be used within Dropdown')
  return ctx
}

export type DropdownProps = {
  children: ReactNode
}

export function Dropdown({ children }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const triggerId = useId()
  const contentId = useId()
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const itemCount = useRef(0)

  const open = useCallback(() => {
    setIsOpen(true)
    setActiveIndex(0)
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
    setActiveIndex(-1)
    triggerRef.current?.focus()
  }, [])

  const toggle = useCallback(() => {
    if (isOpen) close()
    else open()
  }, [isOpen, open, close])

  useEffect(() => {
    if (!isOpen) return
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node
      if (!triggerRef.current?.contains(target)) close()
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [isOpen, close])

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, close])

  return (
    <DropdownContext.Provider value={{ isOpen, open, close, toggle, triggerId, contentId, triggerRef, activeIndex, setActiveIndex, itemCount }}>
      <div data-component="dropdown" style={{ position: 'relative', display: 'inline-block' }}>
        {children}
      </div>
    </DropdownContext.Provider>
  )
}

export const DropdownTrigger = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ onClick, ...props }, ref) => {
    const { toggle, isOpen, triggerId, contentId, triggerRef } = useDropdownContext()

    const setRef = (node: HTMLButtonElement | null) => {
      triggerRef.current = node
      if (typeof ref === 'function') (ref as RefCallback<HTMLButtonElement>)(node)
      else if (ref) (ref as MutableRefObject<HTMLButtonElement | null>).current = node
    }

    return (
      <button
        ref={setRef}
        id={triggerId}
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={contentId}
        data-component="dropdown-trigger"
        onClick={(e) => { toggle(); onClick?.(e) }}
        {...props}
      />
    )
  }
)
DropdownTrigger.displayName = 'DropdownTrigger'

export const DropdownContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ onKeyDown, ...props }, ref) => {
    const { isOpen, contentId, triggerId, close, activeIndex, setActiveIndex, itemCount } = useDropdownContext()
    const contentRef = useRef<HTMLDivElement | null>(null)

    const setRef = (node: HTMLDivElement | null) => {
      contentRef.current = node
      if (typeof ref === 'function') (ref as RefCallback<HTMLDivElement>)(node)
      else if (ref) (ref as MutableRefObject<HTMLDivElement | null>).current = node
    }

    useEffect(() => {
      if (!isOpen || !contentRef.current) return
      const items = contentRef.current.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])')
      itemCount.current = items.length
    })

    useEffect(() => {
      if (!isOpen || !contentRef.current) return
      const items = contentRef.current.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])')
      items[activeIndex]?.focus()
    }, [isOpen, activeIndex])

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      const count = itemCount.current
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((activeIndex + 1) % count)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((activeIndex - 1 + count) % count)
      } else if (e.key === 'Home') {
        e.preventDefault()
        setActiveIndex(0)
      } else if (e.key === 'End') {
        e.preventDefault()
        setActiveIndex(count - 1)
      } else if (e.key === 'Tab') {
        close()
      }
      onKeyDown?.(e)
    }

    if (!isOpen) return null

    return typeof document !== 'undefined' ? createPortal(
      <div
        ref={setRef}
        id={contentId}
        role="menu"
        aria-labelledby={triggerId}
        data-component="dropdown-content"
        onKeyDown={handleKeyDown}
        {...props}
      />,
      document.body
    ) : null
  }
)
DropdownContent.displayName = 'DropdownContent'

export type DropdownItemProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  disabled?: boolean
}

export const DropdownItem = forwardRef<HTMLButtonElement, DropdownItemProps>(
  ({ disabled, onClick, ...props }, ref) => {
    const { close } = useDropdownContext()
    return (
      <button
        ref={ref}
        role="menuitem"
        type="button"
        tabIndex={-1}
        disabled={disabled}
        aria-disabled={disabled}
        data-component="dropdown-item"
        onClick={(e) => {
          if (!disabled) {
            onClick?.(e)
            close()
          }
        }}
        {...props}
      />
    )
  }
)
DropdownItem.displayName = 'DropdownItem'

export const DropdownSeparator = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  (props, ref) => {
    return <div ref={ref} role="separator" data-component="dropdown-separator" {...props} />
  }
)
DropdownSeparator.displayName = 'DropdownSeparator'

export const DropdownLabel = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  (props, ref) => {
    return <div ref={ref} role="presentation" data-component="dropdown-label" {...props} />
  }
)
DropdownLabel.displayName = 'DropdownLabel'
