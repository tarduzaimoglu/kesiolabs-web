# KesioLabs support preview

Production is disabled by default. In ordinary preview the public curated product and service knowledge works in the browser: messages stay local and no API calls occur. Product snapshots sourced from published catalogue and original locale data. No product prices, inferred stock, or quote/order submission.

The specifically authorized protected Cloudflare Free preview can enable model classification only on the exact experiment/kesiolabs-support Vercel Preview branch, not production, with all six server-side config values:

- KESIO_SUPPORT_CF_ACCOUNT_ID
- KESIO_SUPPORT_CF_GATEWAY_ID
- KESIO_SUPPORT_CF_TOKEN (gateway-scoped Individual AI Gateway Run only)
- KESIO_SUPPORT_CF_MODEL=@cf/google/gemma-4-26b-a4b-it
- KESIO_SUPPORT_CF_FREE_TRIAL=1
- KESIO_SUPPORT_CF_GATEWAY_READY=1 (set only after verifying Free plan, Workers AI Standard billing, dedicated gateway rate limits, no retries/caching/logging, no paid credits or automatic upgrades)

Cloudflare Workers AI Free has a hard daily allowance; exhaustion is an error and the app uses local curated fallback. AI Gateway rate limiting is free and applies uniformly across the gateway; set a conservative sliding limit, e.g. 6/60s, and keep Vercel deployment protection on. No Redis dependency or paid endpoint. For public production rollout separately review independent durable global request caps and privacy obligations, including third-party data processing. Gateway token is restricted to one gateway and cannot manage billing or bypass the gateway by omission. Never place credentials in the browser or repo.

The model sees only fixed public catalogue vocabulary, intent categories and bounded approved candidates, never raw user questions, outputs a numerical response index or unknown. Only exact approved text and links reach the visitor; no generated claims or raw provider output. 8 second timeout, no retry, no tool access or transcript history, no browser tracking, no request/response logs requested. Obvious personal identifiers rejected; disclosure asks for sample questions only. Cloudflare may retain operational metadata and has legal/security exceptions.

Official references:
https://developers.cloudflare.com/workers-ai/platform/pricing/
https://developers.cloudflare.com/workers-ai/platform/data-usage/
https://developers.cloudflare.com/ai-gateway/features/rate-limiting/
https://developers.cloudflare.com/ai-gateway/usage/rest-api/
https://developers.cloudflare.com/ai-gateway/configuration/authentication/
https://developers.cloudflare.com/ai-gateway/observability/logging/

## Trial checkpoint (2026-12-22)

Dedicated gateway kesio-support-preview configured and verified by operator: Free Workers plan, no payment method, standard billing, 6/min sliding request cap, authentication on, logs/cache/retries/multi-provider disabled. Gateway-only token expires 2026-12-29; renew only with user approval and verified free controls. This is preview-only, not deployment approval for production.

Test one synthetic question at a time. Response UI identifies AI-selected vs verified local fallback; diagnostic HTTP headers X-Kesio-Support-Engine and X-Kesio-Support-Result expose only fixed outcomes, never prompts, credentials, provider raw responses or customer data. No console/sensitive logs. This enables reliable validation of actual inference. Model selection of unknown or invalid output cannot suppress a known verified local response. Out-of-scope questions are not sent to the provider.

## Separately authorized live candidate

Do not merge or enable without explicit owner approval. Production only on main and VERCEL_ENV=production, never when KESIO_PREVIEW=1. Use a distinct gateway **kesio-support-live**, with the same verified Workers Free account (no payment method or prepaid credits), Standard billing, fixed allowlisted model, no provider fallback, gateway authentication, 6/min sliding rate cap, request/response logs and cache off. Create narrowly scoped Individual AI Gateway Run token for live gateway only. Configure these production-only Vercel variables (never expose secrets):

- KESIO_SUPPORT_CF_LIVE=1
- KESIO_SUPPORT_CF_LIVE_GATEWAY_READY=1
- KESIO_SUPPORT_CF_LIVE_ACCOUNT_ID
- KESIO_SUPPORT_CF_LIVE_GATEWAY_ID=kesio-support-live
- KESIO_SUPPORT_CF_LIVE_TOKEN
- KESIO_SUPPORT_CF_LIVE_MODEL=@cf/google/gemma-4-26b-a4b-it

Verification: public canonical domain, TR/EN/DE launcher and privacy-policy#ai-support; one synthetic question with AI-selected diagnostic; obvious identifiers/unknown questions local only; gateway 429/timeouts/expiry fall back to verified local answer. No real inquiry submissions. Rotate token before its approved expiry or disable live flag, no payment upgrades. Emergency rollback: remove LIVE flag/disable gateway token and redeploy, or restore previous known-good main deployment fde435f.
