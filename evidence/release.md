# Release Evidence

## Release target

Local-only release readiness for `expo-router-protected-routes-starter`.

## Completed deliverables

- Replaced scaffold scripts with real Expo scripts in `package.json`
- Implemented Expo Router guarded flow using `Stack.Protected`
- Added in-memory auth state (no backend, no storage)
- Added auth/guard tests and passed locally
- Rewrote README and QA evidence files with concrete verification steps and an executed web QA pass
- Removed scaffold marker file after checks passed

## Verification evidence

Executed locally:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Observed:

- lint: pass
- typecheck: pass
- test: 2 suites pass, 4 tests pass
- build: `expo export` success, output in `dist/`
- web QA: root path showed public sign-in view, then switched to protected content after sign-in, then returned to public sign-in after sign-out

## Scope check

- One public signed-out home view at `/`
- One protected signed-in home view backed by `/(protected)/index`
- Auth is in-memory only
- No backend calls, token refresh, AsyncStorage, or SecureStore
- No extra auth screens beyond the single sign-in / sign-out flow

## Scope confirmation

This release contains only one flow and does not include extra auth features.
