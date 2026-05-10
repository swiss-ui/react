// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef } from 'react'
import { Grid, GridItem, type GridProps, type GridItemProps } from '../layout/Grid'

export const StyledGrid = forwardRef<HTMLDivElement, GridProps>(
  ({ className, ...props }, ref) => (
    <Grid ref={ref} className={['swiss-grid', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledGrid.displayName = 'StyledGrid'

export const StyledGridItem = forwardRef<HTMLDivElement, GridItemProps>(
  ({ className, ...props }, ref) => (
    <GridItem ref={ref} className={['swiss-grid-item', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledGridItem.displayName = 'StyledGridItem'
