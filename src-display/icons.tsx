/**
 * Demo icons for the playground canvas and Storybook; distributed components do not
 * depend on them. Each one is Line Awesome's own SVG rendered inline with
 * fill="currentColor", so inside <span data-slot="icon"> it takes the theme's
 * --size-icon and --color-icon-default. Any inline SVG works the same way.
 *
 * Add an icon: import its `las*` export from 'line-awesome' (names follow the
 * `la-*` class, e.g. la-credit-card → lasCreditCard) and give it a key below.
 */
import { LaIcon } from 'line-awesome/react'
import {
  lasAngleDown,
  lasAngleLeft,
  lasAngleRight,
  lasArrowRight,
  lasAtom,
  lasBell,
  lasBold,
  lasCheck,
  lasCode,
  lasColumns,
  lasComment,
  lasCopy,
  lasCreditCard,
  lasEllipsisH,
  lasEnvelope,
  lasEye,
  lasEyeSlash,
  lasFile,
  lasFire,
  lasFolder,
  lasFolderOpen,
  lasGlobe,
  lasGripVertical,
  lasHome,
  lasItalic,
  lasLeaf,
  lasList,
  lasMinus,
  lasPen,
  lasPlus,
  lasSearch,
  lasStar,
  lasThLarge,
  lasTimes,
  lasTrash,
  lasUnderline,
  lasUndo,
  lasUser,
} from 'line-awesome'

import { IconSettings } from '@tabler/icons-react'
const STROKE = 2

export const icons = {
  // Indicators
  caret: <LaIcon icon={lasAngleDown} />,
  branch: <LaIcon icon={lasAngleRight} />,
  prev: <LaIcon icon={lasAngleLeft} />,
  check: <LaIcon icon={lasCheck} />,
  minus: <LaIcon icon={lasMinus} />,
  // Actions
  plus: <LaIcon icon={lasPlus} />,
  arrow: <LaIcon icon={lasArrowRight} />,
  search: <LaIcon icon={lasSearch} />,
  close: <LaIcon icon={lasTimes} />,
  pen: <LaIcon icon={lasPen} />,
  copy: <LaIcon icon={lasCopy} />,
  trash: <LaIcon icon={lasTrash} />,
  more: <LaIcon icon={lasEllipsisH} />,
  reset: <LaIcon icon={lasUndo} />,
  eye: <LaIcon icon={lasEye} />,
  eyeOff: <LaIcon icon={lasEyeSlash} />,
  grip: <LaIcon icon={lasGripVertical} />,
  // Objects
  mail: <LaIcon icon={lasEnvelope} />,
  comment: <LaIcon icon={lasComment} />,
  globe: <LaIcon icon={lasGlobe} />,
  home: <LaIcon icon={lasHome} />,
  // cog: <LaIcon icon={lasCog} />,
  cog: <IconSettings stroke={STROKE} />,
  user: <LaIcon icon={lasUser} />,
  bell: <LaIcon icon={lasBell} />,
  star: <LaIcon icon={lasStar} />,
  creditCard: <LaIcon icon={lasCreditCard} />,
  code: <LaIcon icon={lasCode} />,
  folder: <LaIcon icon={lasFolder} />,
  folderOpen: <LaIcon icon={lasFolderOpen} />,
  file: <LaIcon icon={lasFile} />,
  // Views and formatting
  list: <LaIcon icon={lasList} />,
  grid: <LaIcon icon={lasThLarge} />,
  columns: <LaIcon icon={lasColumns} />,
  bold: <LaIcon icon={lasBold} />,
  italic: <LaIcon icon={lasItalic} />,
  underline: <LaIcon icon={lasUnderline} />,
  // Frameworks
  atom: <LaIcon icon={lasAtom} />,
  fire: <LaIcon icon={lasFire} />,
  leaf: <LaIcon icon={lasLeaf} />,
}
