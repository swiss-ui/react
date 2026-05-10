// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import {
  forwardRef,
  useId,
  useEffect,
  useRef,
  useCallback,
  type TextareaHTMLAttributes,
  type MutableRefObject,
  type RefCallback,
} from 'react'

type ResizeMode = 'none' | 'vertical'

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  size?: 'sm' | 'md' | 'lg'
  invalid?: boolean
  resize?: ResizeMode
  autoResize?: boolean
  describedBy?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ size = 'md', invalid = false, resize = 'vertical', autoResize = false, describedBy, id, style, onChange, ...props }, ref) => {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const internalRef = useRef<HTMLTextAreaElement | null>(null)

    const setRef = useCallback(
      (node: HTMLTextAreaElement | null) => {
        internalRef.current = node
        if (typeof ref === 'function') (ref as RefCallback<HTMLTextAreaElement>)(node)
        else if (ref) (ref as MutableRefObject<HTMLTextAreaElement | null>).current = node
      },
      [ref]
    )

    const adjustHeight = useCallback(() => {
      const el = internalRef.current
      if (!el || !autoResize) return
      el.style.height = 'auto'
      el.style.height = `${el.scrollHeight}px`
    }, [autoResize])

    useEffect(() => {
      adjustHeight()
    }, [adjustHeight])

    return (
      <textarea
        ref={setRef}
        id={inputId}
        data-size={size}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        style={{ resize: autoResize ? 'none' : resize, ...style }}
        onChange={(e) => {
          adjustHeight()
          onChange?.(e)
        }}
        {...props}
      />
    )
  }
)

Textarea.displayName = 'Textarea'
