// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef } from 'react'
import { Container, type ContainerProps } from '../layout/Container'

export const StyledContainer = forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, ...props }, ref) => (
    <Container ref={ref} className={['swiss-container', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledContainer.displayName = 'StyledContainer'
