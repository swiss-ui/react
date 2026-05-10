// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef } from 'react'
import { Heading, type HeadingProps } from '../typography/Heading'

export const StyledHeading = forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, ...props }, ref) => (
    <Heading ref={ref} className={['swiss-heading', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledHeading.displayName = 'StyledHeading'
