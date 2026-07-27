import type { SVGProps } from 'react'

/**
 * Shared premium line-icon set (replaces emojis site-wide).
 * All icons are 24×24, stroke = currentColor, so they inherit text color
 * and size cleanly via className (e.g. className="w-6 h-6 text-brand-orange").
 */

export type IconName =
  | 'home'
  | 'building'
  | 'truck'
  | 'car'
  | 'box'
  | 'mail'
  | 'users'
  | 'shield'
  | 'pin'
  | 'tag'
  | 'clipboard'
  | 'chat'
  | 'phone'
  | 'check'
  | 'globe'
  | 'headset'
  | 'clock'
  | 'sparkle'
  | 'route'
  | 'store'

const PATHS: Record<IconName, React.ReactNode> = {
  home: (
    <path d="M3 10.5 12 4l9 6.5M5.5 9.5V19a1 1 0 0 0 1 1H10v-5h4v5h3.5a1 1 0 0 0 1-1V9.5" />
  ),
  building: (
    <>
      <path d="M4 20V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v15M15 20V9h4a1 1 0 0 1 1 1v10M3 20h18" />
      <path d="M7 8h4M7 12h4M7 16h4" />
    </>
  ),
  truck: (
    <>
      <path d="M3 15V6a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v9M15 8h3.5a1 1 0 0 1 .8.4l2.5 3.3a1 1 0 0 1 .2.6V15" />
      <path d="M2 15h20" />
      <circle cx="7" cy="17.5" r="2" />
      <circle cx="17.5" cy="17.5" r="2" />
    </>
  ),
  car: (
    <>
      <path d="M4 16v-3.2a1 1 0 0 1 .08-.39l1.7-3.9A2 2 0 0 1 7.6 7.3h8.8a2 2 0 0 1 1.83 1.2l1.7 3.9a1 1 0 0 1 .07.4V16" />
      <path d="M3 16h18M4 12.5h16" />
      <circle cx="7.5" cy="16.5" r="1.8" />
      <circle cx="16.5" cy="16.5" r="1.8" />
    </>
  ),
  box: (
    <>
      <path d="M12 3 3.5 7.5v9L12 21l8.5-4.5v-9L12 3Z" />
      <path d="M3.5 7.5 12 12l8.5-4.5M12 12v9" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="m4 7 8 5.5L20 7" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 20a5.5 5.5 0 0 1 11 0M16 5.2a3 3 0 0 1 0 5.6M17 15.2A5.5 5.5 0 0 1 20.5 20" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5 5.5 6v5c0 4 2.8 7.4 6.5 8.5 3.7-1.1 6.5-4.5 6.5-8.5V6L12 3.5Z" />
      <path d="m9.3 12 1.8 1.8 3.6-3.6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s6.5-5 6.5-10.5A6.5 6.5 0 0 0 5.5 10.5C5.5 16 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.3" />
    </>
  ),
  tag: (
    <>
      <path d="M4 12.5V5a1 1 0 0 1 1-1h7.5a1 1 0 0 1 .7.3l6.5 6.5a1 1 0 0 1 0 1.4l-7 7a1 1 0 0 1-1.4 0L4.3 13.2a1 1 0 0 1-.3-.7Z" />
      <circle cx="8.5" cy="8.5" r="1.3" />
    </>
  ),
  clipboard: (
    <>
      <rect x="6" y="4.5" width="12" height="16" rx="2" />
      <path d="M9 4.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 4.5v1H9v-1Z" />
      <path d="M9 11h6M9 14.5h4" />
    </>
  ),
  chat: (
    <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H9l-4 3.5V16H5.5A1.5 1.5 0 0 1 4 14.5v-9Z" />
  ),
  phone: (
    <path d="M6.5 4h3l1.5 4-2 1.2a11 11 0 0 0 4.8 4.8L15 12l4 1.5v3a1.5 1.5 0 0 1-1.6 1.5A13.5 13.5 0 0 1 5 6.6 1.5 1.5 0 0 1 6.5 4Z" />
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.5 2.3 3.8 5.4 3.8 8.5S14.5 18.2 12 20.5c-2.5-2.3-3.8-5.4-3.8-8.5S9.5 5.8 12 3.5Z" />
    </>
  ),
  headset: (
    <>
      <path d="M5 13v-1a7 7 0 0 1 14 0v1" />
      <rect x="3.5" y="13" width="3.5" height="6" rx="1.2" />
      <rect x="17" y="13" width="3.5" height="6" rx="1.2" />
      <path d="M19 19a4 4 0 0 1-4 3.5h-2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  sparkle: (
    <path d="M12 3.5c.5 3.8 1.7 5 5.5 5.5-3.8.5-5 1.7-5.5 5.5-.5-3.8-1.7-5-5.5-5.5 3.8-.5 5-1.7 5.5-5.5ZM18.5 14c.3 1.8.9 2.4 2.7 2.7-1.8.3-2.4.9-2.7 2.7-.3-1.8-.9-2.4-2.7-2.7 1.8-.3 2.4-.9 2.7-2.7Z" />
  ),
  route: (
    <>
      <circle cx="6" cy="18" r="2.3" />
      <circle cx="18" cy="6" r="2.3" />
      <path d="M8.3 18H14a3.5 3.5 0 0 0 0-7H9.5a3.5 3.5 0 0 1 0-7h6" />
    </>
  ),
  store: (
    <>
      <path d="M4 9.5 5 5a1 1 0 0 1 1-.8h12a1 1 0 0 1 1 .8l1 4.5a2.5 2.5 0 0 1-4.5 1.8 2.5 2.5 0 0 1-4.5 0 2.5 2.5 0 0 1-4.5 0A2.5 2.5 0 0 1 4 9.5Z" />
      <path d="M5.5 11.5V19a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-7.5" />
    </>
  ),
}

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName
}

export default function Icon({ name, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {PATHS[name]}
    </svg>
  )
}
