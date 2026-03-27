# Failure Path QA

## Guard regression checks

### Failure case A: signed out but protected content still visible at `/`

- Initial condition: `isAuthenticated = false`
- Expectation: the public home view is rendered and `allowProtectedGroup` stays `false`
- Test coverage: `tests/auth-guards.test.ts`

### Failure case B: sign-out does not invalidate protected access

- Flow: sign in -> sign out
- Expectation: auth snapshot flips back to `false` and subscriber is notified
- Test coverage: `tests/auth-store.test.ts`

### Executed web regression check

- Started the app with `npm run web`
- Confirmed `/` first rendered the public sign-in view
- Clicked **Sign in**, then **Sign out**
- Confirmed the UI returned to the public sign-in view instead of remaining on protected content

## Automated assertion source

```bash
npm test
```

Pass condition: all tests pass; no guard/auth regression detected in this minimal starter scope.
