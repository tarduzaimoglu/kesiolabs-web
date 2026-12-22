# KesioLabs support experiment

Preview uses the public curated product and service knowledge in the browser and does not transmit, persist or track messages. It is not a live model. Clicking a source or contact/email link is an explicit visitor action. Product snapshots sourced from the existing site's published catalogue with 614a275 translations, checked 2026-12-22. Refresh from the published catalogue before production and when products change. Product availability is not inferred; no quote, order or contact endpoint is invoked.

Production is off by default. Requires separately approved rollout and:
- Vercel production runtime and KESIO_SUPPORT_AI=1
- server-only OPENAI_API_KEY and KESIO_SUPPORT_MODEL (explicit currently supported model)
- server-only KESIO_SUPPORT_REDIS_URL and KESIO_SUPPORT_REDIS_TOKEN for a durable private Redis REST store supporting atomic EVAL. The rolling counters cap each client UUID at 12 per hour and global requests at 200 per 24h; UUID is not identity, global limit is the hard bound. Limit keys only, no message content. Revisit abuse protection, capacity and budget before rollout.
- approved AI-provider privacy disclosure and updated applicable privacy policy; store:false is not a promise of zero provider retention.
- actual production smoke test with synthetic nonpersonal input after cost authorization.

The Responses API adapter uses only bounded candidate public information and asks the model to classify the question to a known response ID. Unknown/unmatched answers escalate to the team. No generated claims, tools, account access, quote calculations or model-generated links. OpenAI/Redis requests are fail-closed and time-bounded. The public API is same-origin, checks the payload, caps input length, filters obvious personal identifiers and returns no raw provider errors. Use mock transport for testing until approved.

References:
https://platform.openai.com/docs/api-reference/responses
https://developers.openai.com/api/docs/guides/your-data
https://upstash.com/docs/redis/features/restapi
https://upstash.com/docs/redis/overall/compatibility
