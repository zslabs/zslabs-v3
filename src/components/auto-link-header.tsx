import { createContext, useContext } from 'react'

import { css } from '@css/css'
import { inlineIcon } from '@css/patterns'

import { headingText, slugify } from '@/helpers/slug'
import Hash from '@/icons/hash.svg?react'

interface AutoLinkHeaderProps {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5'
}

export const HeadingSlugContext =
  createContext<(value: string) => string>(slugify)

export default function AutoLinkHeader({
  as: Component = 'h1',
  children,
  ...rest
}: AutoLinkHeaderProps & React.HTMLAttributes<HTMLHeadingElement>) {
  const nextSlug = useContext(HeadingSlugContext)
  const id = nextSlug(headingText(children))

  return (
    <Component {...rest}>
      <a href={`#${id}`} id={id} className="group">
        {children}{' '}
        <span
          className={css({
            opacity: '0',
            transitionProperty: 'opacity',
            transitionDuration: 'fast',
            transitionTimingFunction: 'default',
            color: 'slate.11',

            _groupHover: {
              opacity: '100',
            },
          })}
        >
          <Hash className={inlineIcon()} />
        </span>
      </a>
    </Component>
  )
}
