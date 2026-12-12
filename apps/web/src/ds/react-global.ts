// The design-system bundle is a classic script that reads a global React.
// This module runs before it (see ./index.ts), so the bundle finds the app's own React.
import * as React from 'react'

;(globalThis as unknown as { React: typeof React }).React = React
