// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useId,
  forwardRef,
  type HTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
  type MutableRefObject,
  type RefCallback,
} from 'react'
import { createPortal } from 'react-dom'
import { focusTrap } from '@swiss-ui/utils'

type ModalContextValue = {
  isOpen: boolean
  onClose: () => void
  titleId: string
  descriptionId: string
}

const ModalContext = createContext<ModalContextValue | null>(null)

function useModalContext() {
  const ctx = useContext(ModalContext)
  if (!ctx) throw new Error('Modal compound components must be used within Modal')
  return ctx
}

export type ModalProps = {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  initialFocusRef?: MutableRefObject<HTMLElement | null>
}

export function Modal({ isOpen, onClose, children }: ModalProps) {
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <ModalContext.Provider value={{ isOpen, onClose, titleId, descriptionId }}>
      {typeof document !== 'undefined' && createPortal(children, document.body)}
    </ModalContext.Provider>
  )
}

export const ModalOverlay = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ onClick, ...props }, ref) => {
    const { onClose } = useModalContext()
    return (
      <div
        ref={ref}
        data-component="modal-overlay"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
          onClick?.(e)
        }}
        {...props}
      />
    )
  }
)
ModalOverlay.displayName = 'ModalOverlay'

export const ModalContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  (props, ref) => {
    const { titleId, descriptionId } = useModalContext()
    const contentRef = useRef<HTMLDivElement | null>(null)
    const trapRef = useRef<ReturnType<typeof focusTrap> | null>(null)

    const setRef = (node: HTMLDivElement | null) => {
      contentRef.current = node
      if (typeof ref === 'function') (ref as RefCallback<HTMLDivElement>)(node)
      else if (ref) (ref as MutableRefObject<HTMLDivElement | null>).current = node
    }

    useEffect(() => {
      if (!contentRef.current) return
      trapRef.current = focusTrap(contentRef.current)
      trapRef.current.activate()
      return () => {
        trapRef.current?.deactivate()
      }
    }, [])

    return (
      <div
        ref={setRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        data-component="modal-content"
        {...props}
      />
    )
  }
)
ModalContent.displayName = 'ModalContent'

export const ModalHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  (props, ref) => {
    return <div ref={ref} data-component="modal-header" {...props} />
  }
)
ModalHeader.displayName = 'ModalHeader'

export function ModalTitle({ children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  const { titleId } = useModalContext()
  return <h2 id={titleId} data-component="modal-title" {...props}>{children}</h2>
}

export const ModalBody = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  (props, ref) => {
    const { descriptionId } = useModalContext()
    return <div ref={ref} id={descriptionId} data-component="modal-body" {...props} />
  }
)
ModalBody.displayName = 'ModalBody'

export const ModalFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  (props, ref) => {
    return <div ref={ref} data-component="modal-footer" {...props} />
  }
)
ModalFooter.displayName = 'ModalFooter'

export const ModalCloseButton = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(
  (props, ref) => {
    const { onClose } = useModalContext()
    return (
      <button
        ref={ref}
        type="button"
        aria-label="Close modal"
        data-component="modal-close"
        onClick={onClose}
        {...props}
      />
    )
  }
)
ModalCloseButton.displayName = 'ModalCloseButton'
