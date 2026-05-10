// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { type ElementType } from 'react'
import { Button, type ButtonProps } from '../controls/Button'

export const StyledButton = function <E extends ElementType = 'button'>({
  className,
  ...props
}: ButtonProps<E>) {
  return (
    <Button
      className={['swiss-button', className].filter(Boolean).join(' ')}
      {...(props as any)}
    />
  )
} as unknown as typeof Button
