// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import {
  useState,
  useRef,
  useId,
  useEffect,
  useCallback,
  cloneElement,
  type ReactElement,
  type HTMLAttributes,
  type CSSProperties,
  type ReactNode,
  type MouseEvent,
  type FocusEvent,
} from 'react'
import { createPortal } from 'react-dom'

type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right'

export type TooltipProps = {
  content: ReactNode
  placement?: TooltipPlacement
  delay?: number
  disabled?: boolean
  children: ReactElement
}

type Position = { top: number; left: number }

function getPosition(trigger: DOMRect, tooltip: DOMRect, placement: TooltipPlacement): Position {
  const gap = 8
  switch (placement) {
    case 'top':
      return {
        top: trigger.top - tooltip.height - gap + window.scrollY,
        left: trigger.left + trigger.width / 2 - tooltip.width / 2 + window.scrollX,
      }
    case 'bottom':
      return {
        top: trigger.bottom + gap + window.scrollY,
        left: trigger.left + trigger.width / 2 - tooltip.width / 2 + window.scrollX,
      }
    case 'left':
      return {
        top: trigger.top + trigger.height / 2 - tooltip.height / 2 + window.scrollY,
        left: trigger.left - tooltip.width - gap + window.scrollX,
      }
    case 'right':
      return {
        top: trigger.top + trigger.height / 2 - tooltip.height / 2 + window.scrollY,
        left: trigger.right + gap + window.scrollX,
      }
  }
}

export function Tooltip({ content, placement = 'top', delay = 300, disabled = false, children }: TooltipProps) {
  const [visible, setVisible] = useState(false)
  const [position, setPosition] = useState<Position>({ top: 0, left: 0 })
  const triggerRef = useRef<HTMLElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const tooltipId = useId()

  const show = useCallback(() => {
    if (disabled) return
    timerRef.current = setTimeout(() => setVisible(true), delay)
  }, [disabled, delay])

  const hide = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setVisible(false)
  }, [])

  useEffect(() => {
    if (!visible || !triggerRef.current || !tooltipRef.current) return
    const triggerRect = triggerRef.current.getBoundingClientRect()
    const tooltipRect = tooltipRef.current.getBoundingClientRect()
    setPosition(getPosition(triggerRect, tooltipRect, placement))
  }, [visible, placement])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const tooltipStyle: CSSProperties = {
    position: 'fixed',
    top: position.top,
    left: position.left,
    zIndex: 9999,
    pointerEvents: 'none',
  }

  const childProps = children.props as HTMLAttributes<HTMLElement>

  const trigger = cloneElement(children, {
    ref: triggerRef,
    'aria-describedby': visible ? tooltipId : undefined,
    onMouseEnter: (e: MouseEvent<HTMLElement>) => { show(); childProps.onMouseEnter?.(e) },
    onMouseLeave: (e: MouseEvent<HTMLElement>) => { hide(); childProps.onMouseLeave?.(e) },
    onFocus: (e: FocusEvent<HTMLElement>) => { show(); childProps.onFocus?.(e) },
    onBlur: (e: FocusEvent<HTMLElement>) => { hide(); childProps.onBlur?.(e) },
  } as HTMLAttributes<HTMLElement>)

  return (
    <>
      {trigger}
      {visible && typeof document !== 'undefined' && createPortal(
        <div
          ref={tooltipRef}
          id={tooltipId}
          role="tooltip"
          data-component="tooltip"
          data-placement={placement}
          style={tooltipStyle}
        >
          {content}
        </div>,
        document.body
      )}
    </>
  )
}
