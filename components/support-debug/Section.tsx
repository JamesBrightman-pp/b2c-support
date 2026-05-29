import Icon from '../ui/Icon'
import FieldTile, { type FieldDef } from './FieldTile'
import JsonCard from './JsonCard'

interface SectionField {
  key: string
  icon: string
}

interface Props {
  glyph: string
  title: string
  fields: SectionField[]
  fieldDefs: Record<string, FieldDef>
  result: Record<string, unknown> | null
  loading: boolean
  rawJson?: unknown
}

export default function Section({ glyph, title, fields, fieldDefs, result, loading, rawJson }: Props) {
  return (
    <div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        marginBottom: 12, marginTop: 24,
      }}>
        <Icon name={glyph as never} size={16} color="var(--fg-3)" stroke={1.8}/>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-2)', letterSpacing: '0.02em' }}>
          {title}
        </span>
        <span style={{ fontSize: 12, color: 'var(--fg-muted)', fontVariantNumeric: 'tabular-nums' }}>
          · {fields.length}
        </span>
        <div style={{ flex: 1, height: 1, background: 'var(--border-subtle)', marginLeft: 6 }}/>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gap: 12,
      }}>
        {fields.map(f => (
          <FieldTile
            key={f.key}
            def={fieldDefs[f.key]}
            icon={f.icon}
            value={result?.[f.key] as never}
            loading={loading}
          />
        ))}
      </div>

      {(rawJson !== undefined) && (
        <div style={{ marginTop: 12 }}>
          <JsonCard data={rawJson} loading={loading}/>
        </div>
      )}
    </div>
  )
}
