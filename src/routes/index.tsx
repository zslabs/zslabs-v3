import type { ReactNode } from 'react'

import { css } from '@css/css'
import { inlineIcon } from '@css/patterns'
import { createFileRoute } from '@tanstack/react-router'

import { ButtonLink } from '@/components/button'
import HomepageWrapper from '@/components/homepage-wrapper'
import { List, ListItem } from '@/components/list'
import Prose from '@/components/prose'
import SectionTitle from '@/components/section-title'
import { Tab, TabList, TabPanel, Tabs } from '@/components/tabs'
import type { TextLinkProps } from '@/components/text-link'
import TextLink from '@/components/text-link'
import Article from '@/icons/article.svg?react'
import Atom from '@/icons/atom.svg?react'
import Collection from '@/icons/collection.svg?react'
import CSS from '@/icons/css.svg?react'
import Droplet from '@/icons/droplet.svg?react'
import Icons from '@/icons/icons.svg?react'
import ListProject from '@/icons/list.svg?react'
import Mountain from '@/icons/mountain.svg?react'
import Profile from '@/icons/profile.svg?react'
import Slack from '@/icons/slack.svg?react'
import Stonks from '@/icons/stonks.svg?react'
import Theming from '@/icons/theming.svg?react'
import Token from '@/icons/token.svg?react'
import Tokens from '@/icons/tokens.svg?react'
import Trends from '@/icons/trends.svg?react'
import Versus from '@/icons/versus.svg?react'
import WesAnderSlack from '@/icons/wes-anderslack.svg?react'
import X from '@/icons/x.svg?react'

export const Route = createFileRoute('/')({
  component: Homepage,
})

type ProjectItem = {
  label: string
  description: ReactNode
  icon: ReactNode
  to?: TextLinkProps['to']
  mono?: boolean
}

const PROJECT_TABS = [
  {
    id: 'utilities',
    title: 'Utilities',
    items: [
      {
        label: 'Versus',
        to: 'https://vs.zslabs.com',
        description: 'Compare athlete statistics across different eras.',
        icon: <Versus />,
      },
      {
        label: 'Stonks',
        to: 'https://stonks.zslabs.com',
        description: 'Because the world needs another stock ticker.',
        icon: <Stonks />,
      },
      {
        label: 'Trends',
        to: 'https://trends.zslabs.com',
        description:
          'Sports card and trading card game auctions ending soon on eBay.',
        icon: <Trends />,
      },
      {
        label: 'List',
        to: 'https://list.zslabs.com',
        icon: <ListProject />,
        description:
          'The best experience for monitoring activity on multiple eBay search terms.',
      },
      {
        label: 'Profile',
        to: 'https://profile.zslabs.com',
        icon: <Profile />,
        description:
          'Personalized eBay seller profiles; the way they should be.',
      },
      {
        label: 'Collection',
        to: 'https://collection.zslabs.com',
        icon: <Collection />,
        description: 'Curated lists of eBay items; no filters needed.',
      },
    ],
  },
  {
    id: 'slack',
    title: 'Slack',
    items: [
      {
        label: 'ChromaSlack',
        to: 'https://chromaslack.zslabs.com',
        description: 'Upload any image and generate a Slack theme.',
        icon: <Droplet />,
      },
      {
        label: 'Wes Anderslack',
        icon: <WesAnderSlack />,
        to: 'https://wesanderslack.zslabs.com',
        description:
          'While the original was lost to time, I decided to bring back a fan-favorite; honoring a great director of some of my favorite movies.',
      },
      {
        label: 'CSS infrastructure',
        icon: <CSS />,
        description:
          "As technical lead of CSS infrastructure at Slack, I've implemented technologies that help engineers write code safer and more efficiently; while also developing a migration path for our legacy build system to a unified architecture that provides the same benefits to all parts of the product. I'm an advocate for modern practices, that help us rely less on client-side logic for more performant experiences.",
      },
      {
        label: 'Theming',
        icon: <Theming />,
        description: (
          <>
            Technical and team lead for Slack&apos;s new theming infrastructure
            across desktop, iOS, and Android. Developed migration methods across
            thousands of assets, while simplifying both the storage,
            application, and manipulation of color preferences throughout each
            platform.{' '}
            <TextLink
              title="Release announcement"
              to="https://twitter.com/zslabs/status/1698304419979313651"
            >
              <X className={inlineIcon()} />
            </TextLink>
          </>
        ),
      },
      {
        label: 'Design tokens',
        icon: <Tokens />,
        description: (
          <>
            Build tool that uses Figma design primitives to scale across
            desktop, iOS, and Android. This design system is the basis for all
            experiences across Slack; which also includes custom{' '}
            <TextLink to="https://lightningcss.dev/transforms.html">
              Lightning CSS transforms
            </TextLink>{' '}
            to enable engineers to reference generated values quickly.
          </>
        ),
      },
      {
        label: 'Icon automation library',
        icon: <Icons />,
        description:
          'Build tool that integrates with the Figma API to extract and create SVG icons for use across desktop, iOS, and Android. This library takes the place of an antiquated process which normally took hours; can now be built and released across all Slack platforms in minutes.',
      },
    ],
  },
  {
    id: 'open-source',
    title: 'Open source',
    items: [
      {
        label: 'Atomic CSS Modules',
        to: 'https://atomic.zslabs.com',
        description:
          'Build plugin that generates atomic utility classes from CSS Modules.',
        icon: <Atom />,
      },
      {
        label: 'token()',
        mono: true,
        to: '/token',
        icon: <Token />,
        description:
          'A thoughtfully curated and opinionated preset for design systems — uniting linting, tooling, and perspective to align design and engineering.',
      },
    ],
  },
] as const satisfies ReadonlyArray<{
  id: string
  title: string
  items: ReadonlyArray<ProjectItem>
}>

function Intro() {
  return (
    <section id="about">
      <SectionTitle>Zach Schnackel</SectionTitle>
      <Prose>
        <p>
          I&apos;m a Software Engineer based in Charlotte, NC. Happy to be part
          of the design infrastructure team at{' '}
          <TextLink to="https://slack.com">
            <Slack className={inlineIcon()} /> Slack
          </TextLink>
          ; building tools to help designers and engineers collaborate more
          efficiently.
        </p>
        <p>
          My focuses include design systems, build tooling, and AI enablement to
          fuel large-scale projects.
        </p>
        <p>
          Outside of technology, I love spending time with my family and hiking
          in the NC mountains{' '}
          <TextLink
            title="Elk Knob State Park"
            to="https://www.ncparks.gov/state-parks/elk-knob-state-park"
          >
            <span
              className={css({
                color: 'slate.12',
              })}
            >
              <Mountain className={inlineIcon()} />
            </span>
          </TextLink>
        </p>
      </Prose>
      <div
        className={css({
          display: 'flex',
          justifyContent: 'space-between',
          gap: '4',
          marginBlockStart: '8',
        })}
      >
        <ButtonLink to="/experience" variation="contrast">
          Experience
        </ButtonLink>
        <ButtonLink to="/uses">What I use</ButtonLink>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects">
      <SectionTitle>Projects</SectionTitle>
      <div
        className={css({
          marginBlockEnd: '12',
        })}
      >
        <Prose>
          <p>
            A mix of experiments, Slack infrastructure work, and things I built
            mostly to scratch my own itch.
          </p>
        </Prose>
      </div>
      <Tabs defaultSelectedKey="utilities">
        <TabList aria-label="Projects" items={PROJECT_TABS}>
          {(item) => <Tab>{item.title}</Tab>}
        </TabList>
        {PROJECT_TABS.map((category) => (
          <TabPanel key={category.id} id={category.id}>
            <List>
              {category.items.map((project) => (
                <ListItem
                  key={project.label}
                  label={project.label}
                  mono={'mono' in project ? project.mono : undefined}
                  to={'to' in project ? project.to : undefined}
                  icon={project.icon}
                >
                  {project.description}
                </ListItem>
              ))}
            </List>
          </TabPanel>
        ))}
      </Tabs>
    </section>
  )
}

function Articles() {
  return (
    <section
      id="articles"
      className={css({
        textAlign: 'center',
      })}
    >
      <ButtonLink variation="default" to="/articles">
        <Article />
        Articles archive
      </ButtonLink>
    </section>
  )
}

function Homepage() {
  return (
    <HomepageWrapper>
      <Intro />
      <Projects />
      <Articles />
    </HomepageWrapper>
  )
}
