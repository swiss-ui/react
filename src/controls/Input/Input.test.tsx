// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Input } from './Input'

describe('Input', () => {
  it('renders an input element', () => {
    render(<Input />)
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('sets aria-invalid when invalid', () => {
    render(<Input invalid />)
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid')
  })

  it('forwards ref', () => {
    const ref = { current: null }
    render(<Input ref={ref} />)
    expect(ref.current).not.toBeNull()
  })

  it('applies aria-describedby when provided', () => {
    render(<Input describedBy="hint-id" />)
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-describedby', 'hint-id')
  })
})
