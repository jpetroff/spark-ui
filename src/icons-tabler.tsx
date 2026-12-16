/**
 * Tabler variant of ./icons.tsx: the same keys, drawn with @tabler/icons-react instead
 * of Line Awesome, so swapping the import path swaps the whole demo icon set. Demo
 * only; distributed components do not depend on it. Tabler icons are stroked SVGs
 * using stroke="currentColor", so inside <span data-slot="icon"> they take the
 * theme's --color-icon-default; size them with --size-icon like any inline SVG.
 *
 * Add an icon: import its `Icon*` export from '@tabler/icons-react' (names follow the
 * tabler.io/icons slug, e.g. credit-card → IconCreditCard) and give it a key below.
 */
import {
  IconArchive,
  IconArrowBackUp,
  IconArrowRight,
  IconAtom,
  IconBell,
  IconBold,
  IconCheck,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconCode,
  IconCopy,
  IconCreditCard,
  IconDots,
  IconEye,
  IconEyeOff,
  IconFile,
  IconFlame,
  IconFolder,
  IconFolderOpen,
  IconGripVertical,
  IconHome,
  IconInbox,
  IconItalic,
  IconLayoutColumns,
  IconLayoutGrid,
  IconLeaf,
  IconList,
  IconMail,
  IconMailOpened,
  IconMessageCircle,
  IconMinus,
  IconPencil,
  IconPlus,
  IconRestore,
  IconRotate,
  IconSearch,
  IconSend,
  IconSettings,
  IconStar,
  IconStarFilled,
  IconTag,
  IconTrash,
  IconUnderline,
  IconUser,
  IconWorld,
  IconX,
} from '@tabler/icons-react'

const STROKE = 1.5

export const icons = {
  // Indicators
  caret: <IconChevronDown stroke={STROKE} />, // la-angle-down
  branch: <IconChevronRight stroke={STROKE} />, // la-angle-right
  prev: <IconChevronLeft stroke={STROKE} />, // la-angle-left
  check: <IconCheck stroke={STROKE} />,
  minus: <IconMinus stroke={STROKE} />,
  // Actions
  plus: <IconPlus stroke={STROKE} />,
  arrow: <IconArrowRight stroke={STROKE} />,
  search: <IconSearch stroke={STROKE} />,
  close: <IconX stroke={STROKE} />, // la-times
  pen: <IconPencil stroke={STROKE} />, // la-pen
  copy: <IconCopy stroke={STROKE} />,
  trash: <IconTrash stroke={STROKE} />,
  more: <IconDots stroke={STROKE} />, // la-ellipsis-h
  reset: <IconRotate stroke={STROKE} />, // la-undo
  eye: <IconEye stroke={STROKE} />,
  eyeOff: <IconEyeOff stroke={STROKE} />, // la-eye-slash
  grip: <IconGripVertical stroke={STROKE} />, // la-grip-vertical
  reply: <IconArrowBackUp stroke={STROKE} />,
  archive: <IconArchive stroke={STROKE} />,
  restore: <IconRestore stroke={STROKE} />,
  send: <IconSend stroke={STROKE} />,
  // Objects
  mail: <IconMail stroke={STROKE} />, // la-envelope
  mailOpen: <IconMailOpened stroke={STROKE} />,
  inbox: <IconInbox stroke={STROKE} />,
  tag: <IconTag stroke={STROKE} />,
  comment: <IconMessageCircle stroke={STROKE} />, // la-comment (round bubble)
  globe: <IconWorld stroke={STROKE} />, // la-globe
  home: <IconHome stroke={STROKE} />,
  cog: <IconSettings stroke={STROKE} />, // la-cog
  user: <IconUser stroke={STROKE} />,
  bell: <IconBell stroke={STROKE} />,
  star: <IconStarFilled />, // la-star (solid)
  starOutline: <IconStar stroke={STROKE} />,
  creditCard: <IconCreditCard stroke={STROKE} />,
  code: <IconCode stroke={STROKE} />,
  folder: <IconFolder stroke={STROKE} />,
  folderOpen: <IconFolderOpen stroke={STROKE} />,
  file: <IconFile stroke={STROKE} />,
  // Views and formatting
  list: <IconList stroke={STROKE} />,
  grid: <IconLayoutGrid stroke={STROKE} />, // la-th-large (2×2 tiles)
  columns: <IconLayoutColumns stroke={STROKE} />, // la-columns (split panel)
  bold: <IconBold stroke={STROKE} />,
  italic: <IconItalic stroke={STROKE} />,
  underline: <IconUnderline stroke={STROKE} />,
  // Frameworks
  atom: <IconAtom stroke={STROKE} />,
  fire: <IconFlame stroke={STROKE} />, // la-fire
  leaf: <IconLeaf stroke={STROKE} />,
}
