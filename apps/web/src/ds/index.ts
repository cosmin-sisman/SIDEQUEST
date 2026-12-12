// The SIDEQUEST design system as typed ES imports: `import { Button } from '@/ds'`.
// The components come from design-system/components/bundle.js unchanged, the prop types
// from design-system/components/index.d.ts. Import order matters: React must be global
// before the bundle runs.
import './react-global'
import '@ds/components/bundle.js'
import '@ds/tokens.css'
import '@ds/components/bundle.css'

import type { FC } from 'react'
import type {
  AvatarProps,
  ButtonProps,
  ChainProgressProps,
  ChipProps,
  DensityProps,
  IconName,
  IconProps,
  LogoProps,
  NextSetCardProps,
  PointsProps,
  QuestCardProps,
  StatCardProps,
  StatusBarProps,
  TabBarProps,
  TabItemProps,
} from '@ds/components/index'

interface Sidequest {
  Logo: FC<LogoProps>
  Icon: FC<IconProps>
  Button: FC<ButtonProps>
  Chip: FC<ChipProps>
  Density: FC<DensityProps>
  Avatar: FC<AvatarProps>
  Points: FC<PointsProps>
  QuestCard: FC<QuestCardProps>
  NextSetCard: FC<NextSetCardProps>
  ChainProgress: FC<ChainProgressProps>
  StatCard: FC<StatCardProps>
  TabItem: FC<TabItemProps>
  TabBar: FC<TabBarProps>
  StatusBar: FC<StatusBarProps>
}

const ds = (globalThis as unknown as { Sidequest?: Partial<Sidequest> }).Sidequest
if (!ds?.Button) throw new Error('The design-system bundle did not load: window.Sidequest is empty')

export const {
  Logo,
  Icon,
  Button,
  Chip,
  Density,
  Avatar,
  Points,
  QuestCard,
  NextSetCard,
  ChainProgress,
  StatCard,
  TabItem,
  TabBar,
  StatusBar,
} = ds as Sidequest

export type {
  AvatarProps,
  ButtonProps,
  ChainProgressProps,
  ChipProps,
  DensityProps,
  IconName,
  IconProps,
  LogoProps,
  NextSetCardProps,
  PointsProps,
  QuestCardProps,
  StatCardProps,
  StatusBarProps,
  TabBarProps,
  TabItemProps,
}
