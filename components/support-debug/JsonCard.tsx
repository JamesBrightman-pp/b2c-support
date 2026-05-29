import { CopyButton } from '../ui/Atoms'

interface Props {
  data: unknown
  loading: boolean
}

export default function JsonCard({ data, loading }: Props) {
  const formatted = data != null ? JSON.stringify(data, null, 2) : ''

  return (
    <div style={{
      background: 'var(--white)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
    }}>
      {/* Header row */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '10px 14px',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--beige-200)',
      }}>
        <span style={{
          fontSize: 11, fontWeight: 600, letterSpacing: '0.06em',
          textTransform: 'uppercase', color: 'var(--fg-3)',
          fontFamily: 'var(--font-mono)',
        }}>
          GET /v3/carts — raw response
        </span>
        {!loading && data != null && (
          <CopyButton getValue={() => formatted} label="Copy JSON"/>
        )}
      </div>

      {/* Code body */}
      <div style={{ position: 'relative' }}>
        {loading ? (
          <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[80, 60, 90, 50, 70, 40].map((w, i) => (
              <div key={i} className="skeleton" style={{
                height: 13, width: `${w}%`,
                background: 'var(--beige-400)', borderRadius: 3,
              }}/>
            ))}
          </div>
        ) : (
          <pre style={{
            margin: 0,
            padding: '16px 18px',
            fontFamily: 'var(--font-mono)',
            fontSize: 12.5,
            lineHeight: 1.65,
            color: 'var(--fg-2)',
            background: 'var(--white)',
            overflowX: 'auto',
            maxHeight: 420,
            overflowY: 'auto',
            whiteSpace: 'pre',
          }}>
            {formatted || '—'}
          </pre>
        )}
      </div>
    </div>
  )
}
