// Types of the SIDEQUEST components (window.Sidequest). Documentation: nothing type-checks this file.
import type { ReactNode } from 'react'

export type IconName =
  | 'zap' | 'map' | 'calendar' | 'users' | 'gift' | 'clock' | 'walk' | 'music' | 'check' | 'pause' | 'qr'
  | 'bag' | 'camera' | 'mic' | 'sparkle' | 'arrow' | 'trend' | 'alert' | 'lock' | 'shuffle' | 'grid' | 'tent'
  | 'plug' | 'settings' | 'bell' | 'shield' | 'search' | 'mail' | 'message' | 'plus' | 'filter' | 'chevron'
  | 'more' | 'eye' | 'key' | 'globe' | 'list' | 'download' | 'edit' | 'user-plus' | 'link' | 'x' | 'refresh' | 'send'

export interface LogoProps {
  /** The ground it sits on. Paper recolours the wordmark. Default: night. */
  surface?: 'night' | 'paper'
  /** Show the 30px mark without the wordmark. */
  markOnly?: boolean
  className?: string
}

export interface IconProps {
  name: IconName
  /** Rendered size in px. The stroke stays 2px. Default: 24. */
  size?: number
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string
  className?: string
}

export interface ButtonProps {
  /** Primary: the lime action. Secondary: on night. Ink: on paper. Default: primary. */
  kind?: 'primary' | 'secondary' | 'ink'
  /** The trailing icon, or false for none. Default: arrow. */
  icon?: IconName | false
  /** Stretch to the width of the container. */
  block?: boolean
  /** Render a link instead of a button. */
  href?: string
  disabled?: boolean
  type?: 'button' | 'submit'
  onClick?: () => void
  children: ReactNode
  className?: string
}

export interface ChipProps {
  /** Default and selected toggle; reason, boost and paper label. Default: default. */
  kind?: 'default' | 'selected' | 'reason' | 'boost' | 'paper'
  /** Overrides the icon of the kind (check, sparkle, zap), or false for none. */
  icon?: IconName | false
  /** Makes the chip a button; default and selected then report aria-pressed. */
  onClick?: () => void
  children: ReactNode
  className?: string
}

export interface DensityProps {
  /** free: under 40%. busy: 40 to 85%. full: over 85%. Default: free. */
  state?: 'free' | 'busy' | 'full'
  /** Shown after the word, as "Free · 32%". */
  percent?: number
  /** Replaces the default text. */
  children?: ReactNode
  className?: string
}

export interface AvatarProps {
  /** One or two letters, shown in uppercase. */
  initials: string
  color?: 'violet' | 'coral' | 'sky' | 'sun'
  /** Accessible name, such as the nickname. */
  label?: string
  className?: string
}

export interface PointsProps {
  /** Base points, shown with a plus sign. */
  value: number
  /** Shows the boost badge, as "2×". */
  multiplier?: number
  className?: string
}

export interface QuestCardProps {
  state?: 'recommended' | 'paused'
  title: string
  /** Brand · zone · walking time. */
  meta?: string
  /** The icon in the tile. A paused card shows pause. */
  icon?: IconName
  color?: 'violet' | 'coral' | 'sky'
  /** Up to two reasons from the planner's templates. */
  reasons?: string[]
  points?: number
  multiplier?: number
  /** Paused only: the text of the Full pill, such as "Full now · back at 22:30". */
  pausedNote?: string
  /** Paused only: the label on the right. Default: Paused. */
  pausedLabel?: string
  className?: string
}

export interface NextSetCardProps {
  /** The eyebrow. Default: Your next set. */
  label?: string
  artist: string
  stage: string
  /** Start time, as "22:00". */
  time: string
  /** The ETA pill, as "in 40 min · 6 min walk". */
  eta?: string
  className?: string
}

export interface ChainProgressProps {
  title: string
  done: number
  total: number
  /** What the fan gets at the end of the chain. */
  reward?: string
  className?: string
}

export interface StatCardProps {
  label: string
  /** Already formatted, as "1,240". */
  value: string
  /** The change, with its sign and what it compares to. */
  delta?: string
  className?: string
}

export interface TabItemProps {
  icon: IconName
  label: string
  active?: boolean
  href?: string
  onClick?: () => void
  className?: string
}

export interface TabBarProps {
  /** The id of the active tab: now, map, schedule, crew or rewards. */
  active?: string
  /** Replaces the five default tabs. */
  tabs?: { id: string; label: string; icon: IconName; href?: string }[]
  onSelect?: (id: string) => void
  /** The accessible name of the navigation. Default: Main. */
  label?: string
  className?: string
}

export interface StatusBarProps {
  /** The clock text. Default: 21:20. */
  time?: string
  className?: string
}
