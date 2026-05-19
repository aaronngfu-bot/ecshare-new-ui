# EC-Share Marketing Site

Static Next.js foundation for the localized EC-Share home and download pages.

## Routes

- `/en`
- `/en/download`
- `/zh-Hant`
- `/zh-Hant/download`

The root route `/` is intentionally unimplemented. Do not create `app/page.tsx` or middleware redirects unless that scope is explicitly approved.

## Development

```bash
npm run dev
```

Open `http://localhost:3000/en` or `http://localhost:3000/zh-Hant`.

## Validation

```bash
npm run lint
npm run build
npx tsc --noEmit
```

## Scope Notes

- Supported locales are `en` and `zh-Hant`.
- Download CTAs are intentionally non-functional until a real installer target is confirmed.
- No analytics, auth, database, payment, email, form backend, or download pipeline logic is implemented.
- `DESIGN.md` and `source-content/` are preserved source documents and should not be overwritten by UI work.
