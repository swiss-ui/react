// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { Tooltip, type TooltipProps } from '../overlay/Tooltip'

export function StyledTooltip({ children, ...props }: TooltipProps) {
  return (
    <Tooltip {...props}>
      {children}
    </Tooltip>
  )
}
