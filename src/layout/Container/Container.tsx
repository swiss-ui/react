// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef, type HTMLAttributes, type CSSProperties } from 'react'

type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'

export type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  size?: ContainerSize
}

const maxWidthMap: Record<ContainerSize, string> = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  full: '100%',
}

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ size = 'lg', style, ...props }, ref) => {
    const computedStyle: CSSProperties = {
      width: '100%',
      maxWidth: maxWidthMap[size],
      marginLeft: 'auto',
      marginRight: 'auto',
      ...style,
    }
    return <div ref={ref} style={computedStyle} {...props} />
  }
)

Container.displayName = 'Container'
