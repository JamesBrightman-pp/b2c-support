import Icon from '../ui/Icon'

export default function Header() {
  return (
    <header style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
      paddingBottom: 20, borderBottom: '1px solid var(--border-subtle)',
      marginBottom: 32,
    }}>
      <span style={{
        width: 38, height: 38, borderRadius: 'var(--radius-md)',
        background: 'var(--lime-500)', color: 'var(--ink-500)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <Icon name="bug" size={18} stroke={1.8}/>
      </span>
      <h1 style={{
        fontSize: 22, fontWeight: 600, margin: 0,
        letterSpacing: '-0.005em', textAlign: 'center',
        color: 'var(--fg-1)',
      }}>
        Support debug tool
      </h1>
    </header>
  )
}
