# Failure Path QA

## Guard regression checks

### Failure case A: signed out but protected route still available

- Initial condition: `isAuthenticated = false`
- Expectation: `Stack.Protected` only allows `sign-in`
- Test coverage: `tests/auth-guards.test.ts` (`allowProtectedGroup` must be `false`)

### Failure case B: sign-out does not invalidate protected access

- Flow: sign in -> sign out
- Expectation: auth snapshot flips back to `false` and subscriber is notified
- Test coverage: `tests/auth-store.test.ts`

## Automated assertion source

```bash
npm test
```

Pass condition: all tests pass; no guard/auth regression detected in this minimal starter scope.
