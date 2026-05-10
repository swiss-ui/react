// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import type { ComponentPropsWithRef, ElementType } from 'react'

export type PolymorphicProps<E extends ElementType, P = {}> = P &
  Omit<ComponentPropsWithRef<E>, keyof P> & { as?: E }

export type PolymorphicRef<E extends ElementType> = ComponentPropsWithRef<E>['ref']
