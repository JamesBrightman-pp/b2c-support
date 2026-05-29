import { useState } from 'react'
import type { DebugResult } from '../../pages/api/debug'
import Header from './Header'
import InputPanel from './InputPanel'
import SummaryBanner from './SummaryBanner'
import Section from './Section'
import type { FieldDef } from './FieldTile'

const FIELD_DEFS: FieldDef[] = [
  { key: 'customerName',    label: 'Customer name',      kind: 'text', noCopy: true },
  { key: 'customerEmail',   label: 'Customer email',     kind: 'code' },
  { key: 'accountCreated',  label: 'Account created',    kind: 'text', noCopy: true },
  { key: 'userUuid',        label: 'Firebase user ID',   kind: 'code' },
  { key: 'customerGroup',   label: 'Customer group',     kind: 'text' },
  { key: 'cartId',          label: 'Hardware cart ID',   kind: 'code' },
  { key: 'podShopCartId',   label: 'Pod shop cart ID',   kind: 'code' },
  { key: 'cartAmount',      label: 'Cart amount',        kind: 'text', noCopy: true },
  { key: 'isSubscription',  label: 'Is subscription?',   kind: 'text', noCopy: true },
  { key: 'bigcommerce',     label: 'BigCommerce',        kind: 'link' },
  { key: 'supportTool',     label: 'Support tool',       kind: 'link' },
  { key: 'salesforce',      label: 'Salesforce',         kind: 'link' },
]

const SECTIONS = [
  { id: 'customer', title: 'Customer', glyph: 'user', fields: [
    { key: 'customerName',   icon: 'user' },
    { key: 'customerEmail',  icon: 'mail' },
    { key: 'accountCreated', icon: 'calendar' },
    { key: 'userUuid',       icon: 'key' },
    { key: 'customerGroup',  icon: 'tag' },
  ]},
  { id: 'cart', title: 'Cart', glyph: 'shopping-cart', fields: [
    { key: 'cartId',         icon: 'tag' },
    { key: 'podShopCartId',  icon: 'tag' },
    { key: 'cartAmount',     icon: 'shopping-cart' },
    { key: 'isSubscription', icon: 'refresh' },
  ]},
  { id: 'external', title: 'External tools', glyph: 'external', fields: [
    { key: 'bigcommerce', icon: 'external' },
    { key: 'supportTool', icon: 'external' },
    { key: 'salesforce',  icon: 'external' },
  ]},
]

const DEF_BY_KEY = Object.fromEntries(FIELD_DEFS.map(d => [d.key, d]))

type AppState = 'idle' | 'loading' | 'done'

export default function SupportDebugTool() {
  const [message, setMessage] = useState('')
  const [state, setState] = useState<AppState>('idle')
  const [result, setResult] = useState<Record<string, unknown> | null>(null)
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async () => {
    if (!message.trim()) return
    setState('loading')
    setError(null)
    try {
      const resp = await fetch('/api/debug', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: message.trim() }),
      })
      const json = await resp.json()
      if (!resp.ok || 'error' in json) {
        setError(json.error ?? 'Something went wrong')
        setState('idle')
        return
      }
      const d = json as DebugResult
      setResult({
        issueSummary: d.issueSummary || 'No summary available',
        customerName: d.bigCommerce?.customerName ?? null,
        customerEmail: d.bigCommerce?.email ?? null,
        accountCreated: d.bigCommerce?.accountCreated ?? null,
        userUuid: d.bigCommerce?.firebaseUserId ?? null,
        customerGroup: d.bigCommerce?.customerGroup ?? null,
        cartId: d.cartId,
        podShopCartId: d.bigCommerce?.podShopCartId ?? null,
        cartAmount: d.bigCommerce?.cartAmount != null
          ? `£${Number(d.bigCommerce.cartAmount).toFixed(2)}`
          : null,
        isSubscription: d.bigCommerce != null
          ? (d.bigCommerce.isSubscription ? 'Yes' : 'No')
          : null,
        rawCartData: d.rawCartData ?? null,
        bigcommerce: d.bigCommerce?.bigCommerceUrl
          ? { label: `Customer ${d.bigCommerce.customerId}`, url: d.bigCommerce.bigCommerceUrl }
          : null,
        supportTool: d.bigCommerce?.email
          ? { label: 'Search in support tool', url: `https://support.podenergy.com/accounts?email=${encodeURIComponent(d.bigCommerce.email)}` }
          : { label: 'Open support tool', url: 'https://support.podenergy.com/accounts' },
        salesforce: d.salesforceUrl
          ? { label: 'Account & Opportunity', url: d.salesforceUrl }
          : null,
      })
      setState('done')
    } catch (err) {
      setError(String(err))
      setState('idle')
    }
  }

  const onReset = () => {
    setMessage('')
    setResult(null)
    setError(null)
    setState('idle')
  }

  const loading = state === 'loading'

  return (
    <div style={{
      maxWidth: 880, margin: '0 auto',
      padding: '40px 32px 64px',
      fontFamily: 'var(--font-text)',
      color: 'var(--fg-1)',
    }}>
      <Header/>
      <InputPanel
        message={message}
        state={state}
        onChange={setMessage}
        onSubmit={onSubmit}
        onReset={onReset}
      />

      {error && (
        <div style={{
          marginTop: 16,
          padding: '12px 16px',
          background: 'var(--error-100)',
          border: '1px solid var(--error-300)',
          borderRadius: 'var(--radius-lg)',
          color: 'var(--error-700)',
          fontSize: 14,
        }}>
          {error}
        </div>
      )}

      {(loading || state === 'done') && (
        <div>
          <SummaryBanner
            issueSummary={result?.issueSummary as string | undefined}
            loading={loading}
          />
          {SECTIONS.map(sec => (
            <Section
              key={sec.id}
              glyph={sec.glyph}
              title={sec.title}
              fields={sec.fields}
              fieldDefs={DEF_BY_KEY}
              result={result}
              loading={loading}
              rawJson={sec.id === 'cart' ? result?.rawCartData : undefined}
            />
          ))}
        </div>
      )}
    </div>
  )
}
