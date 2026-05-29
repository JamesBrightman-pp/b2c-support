type IconName =
  | 'arrow-right' | 'arrow-up-right' | 'check' | 'x' | 'copy' | 'refresh'
  | 'send' | 'user' | 'mail' | 'calendar' | 'key' | 'shopping-cart'
  | 'tag' | 'external' | 'search' | 'clock' | 'shield-check' | 'alert'
  | 'bug' | 'sparkle' | 'clipboard'

interface Props {
  name: IconName
  size?: number
  stroke?: number
  color?: string
}

const paths: Record<IconName, React.ReactNode> = {
  'arrow-right':    <path d="M5 12h14M13 5l7 7-7 7" />,
  'arrow-up-right': <path d="M7 17 17 7M8 7h9v9" />,
  'check':          <path d="M20 6 9 17l-5-5" />,
  'x':              <path d="M18 6 6 18M6 6l12 12" />,
  'copy':           <><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></>,
  'refresh':        <><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></>,
  'send':           <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />,
  'user':           <><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></>,
  'mail':           <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  'calendar':       <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></>,
  'key':            <><circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3"/></>,
  'shopping-cart':  <><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l3 13h12l2-9H6"/></>,
  'tag':            <><path d="M20 12 12 20 3 11V3h8l9 9Z"/><circle cx="7.5" cy="7.5" r="1"/></>,
  'external':       <><path d="M14 3h7v7"/><path d="M21 3 10 14"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/></>,
  'search':         <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>,
  'clock':          <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  'shield-check':   <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></>,
  'alert':          <><path d="M12 3 2 21h20L12 3Z"/><path d="M12 10v5M12 18h.01"/></>,
  'bug':            <><rect x="8" y="6" width="8" height="14" rx="4"/><path d="M8 10H4M16 10h4M8 14H3M16 14h5M8 18H4M16 18h4M9 6V4a3 3 0 0 1 6 0v2"/></>,
  'sparkle':        <path d="M12 3v6M12 15v6M3 12h6M15 12h6M5 5l4 4M15 15l4 4M5 19l4-4M15 9l4-4" />,
  'clipboard':      <><rect x="6" y="4" width="12" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/></>,
}

export default function Icon({ name, size = 16, stroke = 1.6, color = 'currentColor' }: Props) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke={color}
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0, display: 'inline-block', verticalAlign: 'middle' }}
    >
      {paths[name] ?? <circle cx="12" cy="12" r="10"/>}
    </svg>
  )
}

export type { IconName }
