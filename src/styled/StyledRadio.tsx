// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { forwardRef } from 'react'
import { Radio, RadioGroup, type RadioProps, type RadioGroupProps } from '../controls/Radio'

export const StyledRadio = forwardRef<HTMLInputElement, RadioProps>(
  ({ className, ...props }, ref) => (
    <Radio ref={ref} className={['swiss-radio', className].filter(Boolean).join(' ')} {...props} />
  )
)
StyledRadio.displayName = 'StyledRadio'

export function StyledRadioGroup({ className, ...props }: RadioGroupProps) {
  return <RadioGroup className={['swiss-radio-group', className].filter(Boolean).join(' ')} {...props} />
}
