// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Box } from './Box'

describe('Box', () => {
  it('renders as div by default', () => {
    render(<Box data-testid="box">content</Box>)
    expect(screen.getByTestId('box').tagName).toBe('DIV')
  })

  it('renders as specified element via as prop', () => {
    render(<Box as="section" data-testid="box">content</Box>)
    expect(screen.getByTestId('box').tagName).toBe('SECTION')
  })

  it('forwards ref', () => {
    const ref = { current: null }
    render(<Box ref={ref} data-testid="box" />)
    expect(ref.current).not.toBeNull()
  })

  it('passes through HTML attributes', () => {
    render(<Box data-testid="box" aria-label="test box" />)
    expect(screen.getByTestId('box')).toHaveAttribute('aria-label', 'test box')
  })
})
