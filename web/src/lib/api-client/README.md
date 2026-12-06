# API client (generated)

`schema.d.ts` is generated from the API's OpenAPI file. **Do not edit it by hand.**

```bash
pnpm api-client     # with the API running on http://localhost:8000
```

CI fails if the committed file is out of date. `index.ts` creates the **one** `openapi-fetch` client
(base URL, auth token, error handling, cache tags). Only `features/*/api.ts` files import it.
