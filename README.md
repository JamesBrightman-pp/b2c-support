# B2C Support Debug Tool

Internal tool for the Pod Point support team. Paste a message from the `#help-b2c` Slack channel to extract cart and customer details from BigCommerce — no manual lookups needed.

## What it does

- Parses the cart ID, store hash, Salesforce URL, and issue summary from the Slack message
- Fetches the matching cart and customer from BigCommerce
- Displays customer info, cart value, Firebase user ID, subscription status, and direct links to BigCommerce and Salesforce

## Setup

```bash
cp .env.local.example .env.local
# add your BC_API_KEY
npm install
npm run dev
```

Requires a BigCommerce API key with read access to carts, customers, and customer groups.
