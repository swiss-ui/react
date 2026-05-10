// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import { defineConfig } from 'tsup'

export default defineConfig([
  {
    entry: {
      index: 'src/index.ts',
      'styled/index': 'src/styled/index.ts',
      'primitives/Box/index': 'src/primitives/Box/index.ts',
      'primitives/Text/index': 'src/primitives/Text/index.ts',
      'layout/Container/index': 'src/layout/Container/index.ts',
      'layout/Stack/index': 'src/layout/Stack/index.ts',
      'layout/Grid/index': 'src/layout/Grid/index.ts',
      'typography/Heading/index': 'src/typography/Heading/index.ts',
      'controls/Button/index': 'src/controls/Button/index.ts',
      'controls/Input/index': 'src/controls/Input/index.ts',
      'controls/Textarea/index': 'src/controls/Textarea/index.ts',
      'controls/Select/index': 'src/controls/Select/index.ts',
      'controls/Checkbox/index': 'src/controls/Checkbox/index.ts',
      'controls/Radio/index': 'src/controls/Radio/index.ts',
      'controls/Switch/index': 'src/controls/Switch/index.ts',
      'feedback/Badge/index': 'src/feedback/Badge/index.ts',
      'feedback/Alert/index': 'src/feedback/Alert/index.ts',
      'feedback/Spinner/index': 'src/feedback/Spinner/index.ts',
      'overlay/Modal/index': 'src/overlay/Modal/index.ts',
      'overlay/Tooltip/index': 'src/overlay/Tooltip/index.ts',
      'overlay/Dropdown/index': 'src/overlay/Dropdown/index.ts',
    },
    format: ['esm', 'cjs'],
    dts: true,
    splitting: true,
    treeshake: true,
    clean: true,
    external: ['react', 'react-dom', '@swiss-ui/tokens', '@swiss-ui/utils', '@swiss-ui/icons'],
  },
])
