import { useState } from 'react'
import { PrimaryButton, GhostButton } from '../ui/Atoms'

interface Props {
  message: string
  state: 'idle' | 'loading' | 'done'
  onChange: (v: string) => void
  onSubmit: () => void
  onReset: () => void
}

export default function InputPanel({ message, state, onChange, onSubmit, onReset }: Props) {
  const [focused, setFocused] = useState(false)

  return (
    <div style={{
      background: 'var(--white)',
      borderRadius: 'var(--radius-xl)',
      border: '1px solid var(--border-subtle)',
      padding: 24,
      marginBottom: state === 'idle' ? 0 : 24,
      transition: 'margin 200ms var(--ease-out)',
    }}>
      <label style={{
        display: 'block', fontSize: 14, fontWeight: 600,
        color: 'var(--fg-1)', marginBottom: 8,
      }}>
        Slack message
      </label>
      <p style={{ margin: '0 0 12px', fontSize: 13, lineHeight: 1.5, color: 'var(--fg-3)' }}>
        Copy a message from #help-b2c and paste it here. We&apos;ll extract the cart ID, store and tool links.
      </p>
      <textarea
        value={message}
        onChange={e => onChange(e.target.value)}
        placeholder="Paste here…"
        disabled={state === 'loading'}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%', minHeight: 140, resize: 'vertical',
          border: `1px solid ${focused ? 'var(--navy-400)' : 'var(--border-subtle)'}`,
          borderRadius: 'var(--radius-md)',
          padding: '12px 14px',
          fontFamily: 'var(--font-text)', fontSize: 14, lineHeight: 1.5,
          color: 'var(--fg-1)', background: 'var(--beige-200)',
          outline: 'none', boxSizing: 'border-box',
          transition: 'border-color 160ms',
          opacity: state === 'loading' ? 0.6 : 1,
        }}
      />
      <div style={{
        display: 'flex', justifyContent: 'flex-end', alignItems: 'center',
        gap: 10, marginTop: 14,
      }}>
        {state === 'done' && (
          <GhostButton icon="refresh" onClick={onReset}>Parse another</GhostButton>
        )}
        {state !== 'done' && (
          <PrimaryButton
            onClick={onSubmit}
            loading={state === 'loading'}
            disabled={!message.trim()}
          >
            {state === 'loading' ? 'Working…' : 'Run debug'}
          </PrimaryButton>
        )}
      </div>
    </div>
  )
}
