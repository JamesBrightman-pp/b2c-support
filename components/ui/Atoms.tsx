import { useState } from 'react'
import Icon from './Icon'

export function Spinner({ size = 18, color = 'var(--fg-2)' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: 'inline-block' }}>
      <circle cx="12" cy="12" r="9" stroke={color} strokeOpacity="0.18" strokeWidth="2.5" fill="none"/>
      <path d="M12 3 a9 9 0 0 1 9 9" stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none">
        <animateTransform attributeName="transform" type="rotate"
          from="0 12 12" to="360 12 12" dur="0.9s" repeatCount="indefinite"/>
      </path>
    </svg>
  )
}

interface PrimaryButtonProps {
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  loading?: boolean
  icon?: string
}
export function PrimaryButton({ children, onClick, disabled, loading, icon = 'send' }: PrimaryButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        fontFamily: 'var(--font-text)', fontWeight: 600, fontSize: 15,
        background: disabled || loading ? '#3F4F56' : 'var(--navy-500)',
        color: '#fff', border: 0,
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        borderRadius: 12, padding: '12px 20px',
        display: 'inline-flex', alignItems: 'center', gap: 10,
        transition: 'background 160ms var(--ease-out)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      {loading
        ? <Spinner size={16} color="#fff"/>
        : icon && <Icon name={icon as never} size={16}/>}
      {children}
    </button>
  )
}

interface GhostButtonProps {
  children: React.ReactNode
  onClick?: () => void
  icon?: string
}
export function GhostButton({ children, onClick, icon }: GhostButtonProps) {
  return (
    <button
      onClick={onClick}
      className="ghost-btn"
      style={{
        fontFamily: 'var(--font-text)', fontWeight: 500, fontSize: 14,
        color: 'var(--fg-2)',
        cursor: 'pointer',
        borderRadius: 10, padding: '9px 14px',
        display: 'inline-flex', alignItems: 'center', gap: 8,
        transition: 'background 160ms var(--ease-out), border-color 160ms var(--ease-out)',
      }}
    >
      {icon && <Icon name={icon as never} size={14}/>}
      {children}
    </button>
  )
}

interface StatusPillProps {
  kind: 'success' | 'error' | 'neutral'
  label: string
}
export function StatusPill({ kind, label }: StatusPillProps) {
  const palettes = {
    success: { bg: 'var(--success-100)', fg: 'var(--success-700)', dot: 'var(--success-500)' },
    error:   { bg: 'var(--error-100)',   fg: 'var(--error-700)',   dot: 'var(--error-500)' },
    neutral: { bg: 'var(--beige-400)',   fg: 'var(--fg-2)',        dot: 'var(--fg-3)' },
  }
  const p = palettes[kind]
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      background: p.bg, color: p.fg,
      fontSize: 13, fontWeight: 600, lineHeight: 1,
      padding: '5px 10px 5px 8px', borderRadius: 9999,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 9999, background: p.dot }}/>
      {label}
    </span>
  )
}

export function CodeValue({ children }: { children: React.ReactNode }) {
  return (
    <code style={{
      fontFamily: 'var(--font-mono)',
      fontSize: 13,
      color: 'var(--fg-1)',
      display: 'inline-block',
      maxWidth: '100%',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      verticalAlign: 'middle',
    }}>
      {children}
    </code>
  )
}

export function LinkValue({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href} target="_blank" rel="noopener noreferrer"
      className="link-value"
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 4,
        color: 'var(--navy-500)', textDecoration: 'none',
        fontWeight: 500, fontSize: 14,
        paddingBottom: 1,
        transition: 'border-color 120ms var(--ease-out)',
      }}
    >
      {label}
      <Icon name="arrow-up-right" size={12} stroke={1.8}/>
    </a>
  )
}

export function CopyButton({ getValue, label = 'Copy value' }: { getValue: () => string; label?: string }) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'err'>('idle')
  const [hovered, setHovered] = useState(false)

  const onClick = async (e: React.MouseEvent) => {
    e.stopPropagation()
    const v = getValue()
    if (!v) return
    try {
      await navigator.clipboard.writeText(v)
      setCopyState('copied')
      setTimeout(() => setCopyState('idle'), 1200)
    } catch {
      setCopyState('err')
      setTimeout(() => setCopyState('idle'), 1200)
    }
  }

  const tint =
    copyState === 'copied' ? { color: 'var(--success-700)', bg: 'var(--success-100)', border: 'currentColor' } :
    copyState === 'err'    ? { color: 'var(--error-700)',   bg: 'var(--error-100)',   border: 'currentColor' } :
                             { color: 'var(--fg-3)',         bg: hovered ? 'var(--beige-300)' : 'transparent', border: 'transparent' }

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => { if (copyState === 'idle') setHovered(true) }}
      onMouseLeave={() => setHovered(false)}
      title={copyState === 'copied' ? 'Copied' : copyState === 'err' ? "Couldn't copy" : label}
      aria-label={label}
      style={{
        width: 28, height: 28, flexShrink: 0,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        background: tint.bg, color: tint.color,
        border: `1px solid ${tint.border}`,
        borderRadius: 'var(--radius-sm)',
        cursor: 'pointer',
        transition: 'background 140ms var(--ease-out), color 140ms var(--ease-out)',
      }}
    >
      <Icon
        name={copyState === 'copied' ? 'check' : copyState === 'err' ? 'x' : 'copy'}
        size={14} stroke={1.8}
      />
    </button>
  )
}
