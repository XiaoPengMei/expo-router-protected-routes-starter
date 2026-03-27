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

## Executed web QA

Executed on 2026-03-27 with a local Expo web session:

```bash
npm run web
```

Observed sequence:

1. Loaded `http://localhost:8081/`
2. Signed-out default rendered the **Sign in** view
3. Clicked **Sign in** and the root view switched to the protected screen
4. Clicked **Sign out** and the root view returned to **Sign in**

Pass condition: the signed-out state cannot stay on protected content after sign-out.
