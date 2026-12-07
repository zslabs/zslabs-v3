import type { ReactNode } from 'react'
import { createContext, useContext, useId } from 'react'

import { css, cx } from '@css/css'
import { m } from 'framer-motion'
import type {
  TabListProps as AriaTabListProps,
  TabPanelProps as AriaTabPanelProps,
  TabProps as AriaTabProps,
  TabsProps as AriaTabsProps,
} from 'react-aria-components'
import {
  Tab as AriaTab,
  TabList as AriaTabList,
  TabPanel as AriaTabPanel,
  Tabs as AriaTabs,
} from 'react-aria-components'

const TabsLayoutContext = createContext<string>('tab-underline')

const tabListStyles = css({
  marginBlockEnd: '8',
  display: 'flex',
  gap: '6',
  alignItems: 'center',
})

const tabStyles = css({
  position: 'relative',
  fontSize: 'lg',
  fontWeight: 'medium',
  color: 'slate.11',
  transitionProperty: 'color',
  transitionDuration: 'fast',
  transitionTimingFunction: 'default',
  cursor: 'pointer',

  _hover: {
    color: 'slate.12',
  },

  _focus: {
    outline: 'none',
  },

  _selected: {
    color: 'slate.12',
  },
})

const underlineStyles = css({
  position: 'absolute',
  insetInline: '0',
  insetBlockEnd: '-1.5',
  height: '0.5',
  borderRadius: 'full',
  backgroundLinear: 'to-r',
  gradientFrom: 'blue.9',
  gradientTo: 'iris.9',
})

export function Tabs({ children, ...props }: AriaTabsProps) {
  const id = useId()

  return (
    <TabsLayoutContext.Provider value={`tab-underline-${id}`}>
      <AriaTabs {...props}>{children}</AriaTabs>
    </TabsLayoutContext.Provider>
  )
}

export function TabList<T extends object>({
  className,
  ...props
}: Omit<AriaTabListProps<T>, 'className'> & { className?: string }) {
  return <AriaTabList {...props} className={cx(tabListStyles, className)} />
}

export function Tab({
  children,
  className,
  ...props
}: Omit<AriaTabProps, 'className' | 'children'> & {
  className?: string
  children?: ReactNode
}) {
  const layoutId = useContext(TabsLayoutContext)

  return (
    <AriaTab {...props} className={cx(tabStyles, className)}>
      {({ isSelected }) => (
        <>
          {children}
          {isSelected && (
            <m.span className={underlineStyles} layoutId={layoutId} />
          )}
        </>
      )}
    </AriaTab>
  )
}

export function TabPanel(props: AriaTabPanelProps) {
  return <AriaTabPanel {...props} />
}
