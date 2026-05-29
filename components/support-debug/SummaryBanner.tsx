import Icon from '../ui/Icon'

interface Props {
  issueSummary?: string
  loading: boolean
}

export default function SummaryBanner({ issueSummary, loading }: Props) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 14,
      background: 'var(--ink-500)', color: '#fff',
      padding: '18px 22px',
      borderRadius: 'var(--radius-xl)',
      marginBottom: 4,
    }}>
      <span style={{
        width: 34, height: 34, borderRadius: 9999,
        background: 'var(--lime-500)', color: 'var(--ink-500)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <Icon name="sparkle" size={16} stroke={2}/>
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 11, fontWeight: 600,
          color: 'rgba(255,255,255,0.6)',
          letterSpacing: '0.08em', textTransform: 'uppercase',
        }}>
          Issue summary
        </div>
        {loading ? (
          <div className="skeleton" style={{
            height: 16, width: '55%',
            background: 'rgba(255,255,255,0.18)',
            borderRadius: 4, marginTop: 6,
          }}/>
        ) : (
          <div style={{ fontSize: 16, fontWeight: 500, marginTop: 2 }}>
            {issueSummary}
          </div>
        )}
      </div>
    </div>
  )
}
