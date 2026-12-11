import { List, ListItem } from '@/components/list'
import { Tab, TabList, TabPanel, Tabs as TabsRoot } from '@/components/tabs'
import Antigravity from '@/icons/antigravity.svg?react'
import Backback from '@/icons/backpack.svg?react'
import OnePassword from '@/icons/circle-lock.svg?react'
import Earbuds from '@/icons/earphones.svg?react'
import Mimestream from '@/icons/envelope.svg?react'
import FigCraft from '@/icons/figcraft.svg?react'
import Firefox from '@/icons/firefox.svg?react'
import Ghost from '@/icons/ghost.svg?react'
import GitHub from '@/icons/github.svg?react'
import HandWave from '@/icons/hand-wave.svg?react'
import Iphone from '@/icons/iphone.svg?react'
import Keyboard from '@/icons/keyboard.svg?react'
import MBPro from '@/icons/mbpro.svg?react'
import Monitor from '@/icons/monitor.svg?react'
import Mouse from '@/icons/mouse.svg?react'
import Rectangle from '@/icons/rectangle.svg?react'
import Reminders from '@/icons/reminders.svg?react'
import Stand from '@/icons/stand.svg?react'

const tabs = [
  { id: 'software', title: 'Software' },
  { id: 'gear', title: 'Gear' },
]

function Software() {
  return (
    <List>
      <ListItem
        icon={<Antigravity />}
        label="Antigravity"
        to="https://antigravity.google/"
      >
        I&apos;ve tried them all; Dreamweaver, Sublime Text, BB Edit, Textmate,
        Atom, VS Code, Cursor, etc.
      </ListItem>
      <ListItem
        icon={<FigCraft />}
        label="FigCraft"
        to="https://getartcraft.com/apps/figcraft"
      >
        Previously Sketch, then Figma, but FigCraft is just too good to ignore;
        built for speed.
      </ListItem>
      <ListItem
        icon={<Rectangle />}
        label="Rectangle"
        to="https://rectangleapp.com/"
      >
        The easiest window-management tool I&apos;ve ever used.
      </ListItem>
      <ListItem
        icon={<Firefox />}
        label="Firefox"
        to="https://www.firefox.com/"
      >
        Privacy-focused, open-source, and my daily driver.
      </ListItem>
      <ListItem icon={<Ghost />} label="Ghostty" to="https://ghostty.org">
        While I find myself using the built-in terminal for most things; this
        fits the bill when I need a dedicated workspace.
      </ListItem>
      <ListItem
        icon={<GitHub />}
        label="GitHub Desktop"
        to="https://desktop.github.com/"
      >
        I do feel more accomplished in the terminal at-times, but the interface
        and ease-of-use can&apos;t be understated for all my projects.
      </ListItem>
      <ListItem
        icon={<Mimestream />}
        label="Mimestream"
        to="https://mimestream.com/"
      >
        Handles multiple Google-based email accounts like a champ.
      </ListItem>
      <ListItem
        icon={<OnePassword />}
        label="1Password"
        to="https://1password.com"
      >
        Synced across all my devices; never had an issue.
      </ListItem>
      <ListItem icon={<HandWave />} label="Handy" to="https://handy.computer">
        Fantastic dictation utility that works everywhere.
      </ListItem>
      <ListItem icon={<Reminders />} label="Apple Reminders">
        I&apos;ve tried a few different apps, but the iCloud integration and
        feature-set has always been enough for me.
      </ListItem>
    </List>
  )
}

function Gear() {
  return (
    <List>
      <ListItem
        to="https://amzn.to/4dx5sog"
        icon={<MBPro />}
        label={`MacBook Pro 16" M3 Max`}
      >
        Recently upgraded from a 2019 i9; leaps and bounds better across the
        board!
      </ListItem>
      <ListItem
        to="https://www.amazon.com/dp/B0FQFQG2VL/ref=cm_sw_r_as_gl_api_gl_i_1B2Z3KKYNEWK83GVEDBB?linkCode=ml1&tag=zslabs-20&linkId=20dd538e1b0470641ca5e1006832e5c9"
        icon={<Iphone />}
        label="iPhone 17 Pro Max"
      >
        I swap for a new model every 2-3 years.
      </ListItem>
      <ListItem
        icon={<Monitor />}
        label='Dell UltraSharp 40" monitor'
        to="https://amzn.to/4iaUwh0"
      >
        5k, 120hz; what&apos;s not to love?!
      </ListItem>
      <ListItem
        icon={<Mouse />}
        to="https://amzn.to/3ccyLS8"
        label="Logitech MX Masters"
      >
        An absolute powerhouse of a mouse; never looking back.
      </ListItem>
      <ListItem
        icon={<Keyboard />}
        to="https://link.amazon/B0fpbfB75"
        label="IQUINIX MQ80"
      >
        My second mechanical keyboard; opting for a smaller form-factor.
      </ListItem>
      <ListItem
        icon={<Earbuds />}
        to="https://amzn.to/4usr1xY"
        label="AirPods Pro 3"
      >
        While I'm no audiophile, having a comfortable pair of noise-cancelling
        earbuds is a must for me; these are the best I&apos;ve ever tried.
      </ListItem>
      <ListItem
        to="https://www.aersf.com/travel-pack-3-black"
        icon={<Backback />}
        label="Aer Travel Pack 3"
      >
        I spent way too much time researching backpacks, but this is a
        much-needed, dual-purpose upgrade that I&apos;m happy to add.
      </ListItem>
      <ListItem
        to="https://amzn.to/3dGpYIp"
        icon={<Stand />}
        label="Rain Design mStand"
      >
        Had this since 2016 and still looks/works great.
      </ListItem>
    </List>
  )
}

export default function Tabs() {
  return (
    <TabsRoot defaultSelectedKey="software">
      <TabList aria-label="What I use" items={tabs}>
        {(item) => <Tab>{item.title}</Tab>}
      </TabList>
      <TabPanel id="software">
        <Software />
      </TabPanel>
      <TabPanel id="gear">
        <Gear />
      </TabPanel>
    </TabsRoot>
  )
}
