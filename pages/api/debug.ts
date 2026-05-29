import type { NextApiRequest, NextApiResponse } from 'next'

function extractCartInfo(text: string) {
  const match = text.match(/([a-z0-9]+)::([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})/i)
  if (match) return { storeHash: match[1], cartId: match[2] }
  return null
}

function extractSalesforceUrl(text: string) {
  const match = text.match(/salesforce link[:\s]+<?([^\s>|]+)>?/i)
  return match ? match[1].trim() : null
}

function extractIssueSummary(text: string) {
  const match = text.match(/request summary[:\s]+([^\n]+)/i)
  if (match) return match[1].replace(/[*_`]/g, '').trim()
  return ''
}

function bcHeaders(apiKey: string) {
  return { 'X-Auth-Token': apiKey, Accept: 'application/json', 'Content-Type': 'application/json' }
}

export type DebugResult = {
  issueSummary: string
  storeHash: string | null
  cartId: string | null
  salesforceUrl: string | null
  rawCartData: unknown | null
  bigCommerce: {
    email: string | null
    customerId: number | null
    customerName: string | null
    accountCreated: string | null
    firebaseUserId: string | null
    customerGroup: string | null
    isSubscription: boolean
    podShopCartId: string | null
    cartAmount: number | null
    bigCommerceUrl: string | null
    expired?: boolean
  } | null
}

export type DebugError = { error: string }

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<DebugResult | DebugError>
) {
  if (req.method !== 'POST') return res.status(405).end()

  const { message } = req.body as { message: string }
  if (!message?.trim()) return res.status(400).json({ error: 'message is required' })

  const cartInfo = extractCartInfo(message)
  const salesforceUrl = extractSalesforceUrl(message)
  const issueSummary = extractIssueSummary(message)

  let bigCommerce: DebugResult['bigCommerce'] = null
  let rawCartData: unknown = null

  if (cartInfo) {
    const { storeHash, cartId } = cartInfo
    const headers = bcHeaders(process.env.BC_API_KEY ?? '')

    const cartResp = await fetch(
      `https://api.bigcommerce.com/stores/${storeHash}/v3/carts/${cartId}`,
      { headers }
    )

    if (cartResp.status === 404) {
      bigCommerce = {
        email: null, customerId: null, customerName: null, accountCreated: null,
        firebaseUserId: null, customerGroup: null, isSubscription: false, podShopCartId: null,
        cartAmount: null, bigCommerceUrl: null, expired: true,
      }
    } else {
      if (!cartResp.ok) throw new Error(`BigCommerce cart API error: ${cartResp.status}`)
      const cartJson = await cartResp.json()
      const d = cartJson.data
      rawCartData = cartJson

      let customerName: string | null = null
      let accountCreated: string | null = null
      let firebaseUserId: string | null = null
      let customerGroup: string | null = null
      let isSubscription = false
      let podShopCartId: string | null = null

      if (d.customer_id) {
        const [customerResp, attrResp] = await Promise.allSettled([
          fetch(
            `https://api.bigcommerce.com/stores/${storeHash}/v3/customers?id:in=${d.customer_id}`,
            { headers }
          ).then(r => r.json()),
          fetch(
            `https://api.bigcommerce.com/stores/${storeHash}/v3/customers/attribute-values?customer_id:in=${d.customer_id}`,
            { headers }
          ).then(r => r.json()),
        ])

        let groupId: number | null = null

        if (customerResp.status === 'fulfilled') {
          const c = customerResp.value.data?.[0]
          if (c) {
            customerName = [c.first_name, c.last_name].filter(Boolean).join(' ') || null
            if (c.date_created) {
              const dt = new Date(c.date_created)
              accountCreated = `${String(dt.getDate()).padStart(2,'0')}/${String(dt.getMonth()+1).padStart(2,'0')}/${dt.getFullYear()}`
            }
            groupId = c.customer_group_id ?? null
          }
        }

        if (attrResp.status === 'fulfilled') {
          // Attribute IDs: 28=firebase_user_id, 19=is_subscription, 38=pod_shop_cart_id
          const attrs: Array<{ attribute_id: number; attribute_value: string }> = attrResp.value.data ?? []
          const byId = Object.fromEntries(attrs.map(a => [a.attribute_id, a.attribute_value]))
          firebaseUserId = byId[28] ?? null
          isSubscription = byId[19]?.toLowerCase() === 'true' || byId[19] === '1' || byId[19] === 'yes'
          podShopCartId = byId[38] ?? null
        }

        if (groupId) {
          try {
            const groupResp = await fetch(
              `https://api.bigcommerce.com/stores/${storeHash}/v2/customer_groups/${groupId}`,
              { headers }
            )
            const groupJson = await groupResp.json()
            customerGroup = groupJson.name ?? null
          } catch { /* group not found — leave null */ }
        }
      }

      bigCommerce = {
        email: d.email ?? null,
        customerId: d.customer_id ?? null,
        customerName,
        accountCreated,
        firebaseUserId,
        customerGroup,
        isSubscription,
        podShopCartId,
        cartAmount: d.cart_amount ?? null,
        bigCommerceUrl: d.customer_id
          ? `https://store-${storeHash}.mybigcommerce.com/manage/customers/${d.customer_id}/edit`
          : null,
      }
    }
  }

  res.json({ issueSummary, storeHash: cartInfo?.storeHash ?? null, cartId: cartInfo?.cartId ?? null, salesforceUrl, rawCartData, bigCommerce })
}
