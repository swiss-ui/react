// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef } from 'react'
import { Textarea, type TextareaProps } from '../controls/Textarea'

export const StyledTextarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <Textarea ref={ref} className={['swiss-textarea', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledTextarea.displayName = 'StyledTextarea'
