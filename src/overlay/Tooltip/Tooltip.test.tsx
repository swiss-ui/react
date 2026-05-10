// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { describe, it, expect, vi } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Tooltip } from './Tooltip'

describe('Tooltip', () => {
  it('shows tooltip on hover', async () => {
    vi.useFakeTimers()
    const user = userEvent.setup({ delay: null })
    render(
      <Tooltip content="Helpful text" delay={0}>
        <button>Hover me</button>
      </Tooltip>
    )
    await user.hover(screen.getByRole('button'))
    act(() => { vi.advanceTimersByTime(0) })
    expect(screen.getByRole('tooltip')).toBeInTheDocument()
    vi.useRealTimers()
  })

  it('hides tooltip on mouse leave', async () => {
    vi.useFakeTimers()
    const user = userEvent.setup({ delay: null })
    render(
      <Tooltip content="Helpful text" delay={0}>
        <button>Hover me</button>
      </Tooltip>
    )
    await user.hover(screen.getByRole('button'))
    act(() => { vi.advanceTimersByTime(0) })
    await user.unhover(screen.getByRole('button'))
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
    vi.useRealTimers()
  })

  it('shows tooltip on focus', async () => {
    vi.useFakeTimers()
    render(
      <Tooltip content="Helpful text" delay={0}>
        <button>Focus me</button>
      </Tooltip>
    )
    screen.getByRole('button').focus()
    act(() => { vi.advanceTimersByTime(0) })
    expect(screen.getByRole('tooltip')).toBeInTheDocument()
    vi.useRealTimers()
  })

  it('does not show tooltip when disabled', async () => {
    vi.useFakeTimers()
    const user = userEvent.setup({ delay: null })
    render(
      <Tooltip content="Helpful text" disabled delay={0}>
        <button>No tooltip</button>
      </Tooltip>
    )
    await user.hover(screen.getByRole('button'))
    act(() => { vi.advanceTimersByTime(0) })
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
    vi.useRealTimers()
  })
})
