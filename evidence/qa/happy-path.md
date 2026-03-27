# Happy Path QA

## Goal

Verify the only promised flow works locally:

`sign in -> protected screen -> sign out -> redirect away`

## Command checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Expected result:

- all commands exit 0
- Jest reports 2 suites passed
- build exports bundle to `dist/`

## Manual route check

1. Launch app with `npm run start`
2. Signed-out default shows `sign-in`
3. Tap **Sign in**, app enters protected screen
4. Tap **Sign out**, app leaves protected screen and returns to `sign-in`

Pass condition: signed-out state cannot remain on protected screen.
