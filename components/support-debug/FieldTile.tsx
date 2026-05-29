'use client'
import Icon from '../ui/Icon'
import { CodeValue, LinkValue, CopyButton } from '../ui/Atoms'

export interface FieldDef {
  key: string
  label: string
  kind: 'text' | 'code' | 'link'
  noCopy?: boolean
}

interface LinkVal { label: string; url: string }

type FieldValue = string | boolean | LinkVal | null | undefined

function renderValue(def: FieldDef, val: FieldValue) {
  if (val === undefined || val === null) {
    return <span style={{ color: 'var(--fg-muted)' }}>—</span>
  }
  switch (def.kind) {
    case 'code':
      return <CodeValue>{val as string}</CodeValue>
    case 'link': {
      const lv = val as LinkVal
      return <LinkValue href={lv.url} label={lv.label}/>
    }
    default:
      return <span style={{ color: 'var(--fg-1)', fontSize: 15, fontWeight: 500 }}>{val as string}</span>
  }
}

function copyText(def: FieldDef, val: FieldValue): string {
  if (val == null) return ''
  if (def.kind === 'link' && typeof val === 'object') return (val as LinkVal).url || (val as LinkVal).label || ''
  return String(val)
}

interface Props {
  def: FieldDef
  icon: string
  value: FieldValue
  loading: boolean
}

export default function FieldTile({ def, icon, value, loading }: Props) {
  return (
    <div style={{
      display: 'flex', gap: 14, alignItems: 'flex-start',
      padding: '14px 16px',
      background: 'var(--white)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-subtle)',
      minWidth: 0,
    }}>
      <span style={{
        width: 32, height: 32, flexShrink: 0,
        borderRadius: 'var(--radius-md)',
        background: 'var(--lime-200)',
        color: 'var(--lime-900)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name={icon as never} size={15} stroke={1.7}/>
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 12, fontWeight: 600, color: 'var(--fg-3)',
          letterSpacing: '0.02em', marginBottom: 6,
        }}>
          {def.label}
        </div>
        {loading ? (
          <div className="skeleton" style={{
            height: 14, width: '70%',
            background: 'var(--beige-400)',
            borderRadius: 4,
          }}/>
        ) : (
          <div style={{ minWidth: 0, overflow: 'hidden' }}>
            {renderValue(def, value)}
          </div>
        )}
      </div>
      {!loading && value != null && !def.noCopy && (
        <CopyButton getValue={() => copyText(def, value)} label={`Copy ${def.label}`}/>
      )}
    </div>
  )
}
