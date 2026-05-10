// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef, type HTMLAttributes, type ButtonHTMLAttributes } from 'react'
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  type ModalProps,
} from '../overlay/Modal'

export function StyledModal(props: ModalProps) {
  return <Modal {...props} />
}

export const StyledModalOverlay = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <ModalOverlay ref={ref} className={['swiss-modal-overlay', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledModalOverlay.displayName = 'StyledModalOverlay'

export const StyledModalContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <ModalContent ref={ref} className={['swiss-modal-content', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledModalContent.displayName = 'StyledModalContent'

export const StyledModalHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <ModalHeader ref={ref} className={['swiss-modal-header', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledModalHeader.displayName = 'StyledModalHeader'

export const StyledModalBody = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <ModalBody ref={ref} className={['swiss-modal-body', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledModalBody.displayName = 'StyledModalBody'

export const StyledModalFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <ModalFooter ref={ref} className={['swiss-modal-footer', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledModalFooter.displayName = 'StyledModalFooter'

export const StyledModalCloseButton = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, ...props }, ref) => (
    <ModalCloseButton ref={ref} className={['swiss-modal-close', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledModalCloseButton.displayName = 'StyledModalCloseButton'
