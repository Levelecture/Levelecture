## Description

What changed. One line is enough if the related issue already explains it.

## Related Issue

Link the issue this PR resolves.

## Screenshots (if applicable)

## Checklist

- [ ] I have reviewed my own changes
- [ ] No `.env` or secrets committed
- [ ] `bun format`, `bun check`, and `bun lint` pass
- [ ] `bun run build` passes
- [ ] Tested the change in the browser at desktop and mobile widths (if UI/UX changed)
- [ ] Zod schemas in `src/lib/types/` updated (if the API changed)

If bindings changed: run `bun run gen` and commit `worker-configuration.d.ts`.
