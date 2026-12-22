# KesioLabs support preview

Production has no widget or live provider. In ordinary preview the public curated product and service knowledge works in the browser: messages stay local and no API calls occur. Product snapshots sourced from published catalogue and original locale data. No product prices, inferred stock, or quote/order submission.

The specifically authorized protected Cloudflare Free preview can enable model classification only on the exact experiment/kesiolabs-support Vercel Preview branch, not production, with all six server-side config values:

- KESIO_SUPPORT_CF_ACCOUNT_ID
- KESIO_SUPPORT_CF_GATEWAY_ID
- KESIO_SUPPORT_CF_TOKEN (gateway-scoped Individual AI Gateway Run only)
- KESIO_SUPPORT_CF_MODEL=@cf/google/gemma-4-26b-a4b-it
- KESIO_SUPPORT_CF_FREE_TRIAL=1
- KESIO_SUPPORT_CF_GATEWAY_READY=1 (set only after verifying Free plan, Workers AI Standard billing, dedicated gateway rate limits, no retries/caching/logging, no paid credits or automatic upgrades)

Cloudflare Workers AI Free has a hard daily allowance; exhaustion is an error and the app uses local curated fallback. AI Gateway rate limiting is free and applies uniformly across the gateway; set a conservative sliding limit, e.g. 6/60s, and keep Vercel deployment protection on. No Redis dependency or paid endpoint. For public production rollout separately review independent durable global request caps and privacy obligations, including third-party data processing. Gateway token is restricted to one gateway and cannot manage billing or bypass the gateway by omission. Never place credentials in the browser or repo.

The model sees only synthetic user question and bounded approved candidates, outputs a numerical response index or unknown. Only exact approved text and links reach the visitor; no generated claims or raw provider output. 8 second timeout, no retry, no tool access or transcript history, no browser tracking, no request/response logs requested. Obvious personal identifiers rejected; disclosure asks for sample questions only. Cloudflare may retain operational metadata and has legal/security exceptions.

Official references:
https://developers.cloudflare.com/workers-ai/platform/pricing/
https://developers.cloudflare.com/workers-ai/platform/data-usage/
https://developers.cloudflare.com/ai-gateway/features/rate-limiting/
https://developers.cloudflare.com/ai-gateway/usage/rest-api/
https://developers.cloudflare.com/ai-gateway/configuration/authentication/
https://developers.cloudflare.com/ai-gateway/observability/logging/
