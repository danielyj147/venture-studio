# Payments

## Why LemonSqueezy

No business entity needed. They're merchant of record: legal seller, handles sales tax, VAT, remittance. Payouts via ACH to bank account.

**Fee:** 5% + $0.50/txn. Switch to Stripe when revenue > $500/mo and entity exists.

## Setup

Queue as action in `data/queue.json` when first product reaches pre-launch.

1. Create account at lemonsqueezy.com (free)
2. Connect bank account
3. Create Store
4. Create Product with pricing variants
5. Get checkout URL → store in `project.json → pricing.checkout_url`

## Customer Flow

```
"Upgrade" button → LemonSqueezy hosted checkout (Apple Pay / Google Pay)
→ Email + card → Payment → Receipt emailed → Redirect to app with license key
→ App stores key in Supabase → Paid features unlocked
```

**MVP implementation:** Redirect to `app.com/success?license_key=XXXX`. Store key in user record. Validate against LS API on login.

## Pricing Template

Store in `project.json → pricing`.

| Tier | Purpose |
|---|---|
| Free ($0, volume-limited) | Experience value before paying |
| Pro Annual (default) | Primary revenue, higher LTV |
| Pro Monthly | Fallback for commitment-averse |

Guidelines: Hobbyist $20-40/yr. Professional $40-80/yr. High-value $60-120/yr.

## Free-to-Paid Triggers

Volume limit → "You've used 5 of 5 free entries."
Export → "Export is a Pro feature."
Second unit → "Free includes 1. Upgrade for unlimited."

Never lock existing data. Lock creation of new data only.
