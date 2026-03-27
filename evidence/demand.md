# Demand Evidence

## Public demand signal

- Primary source: `https://github.com/expo/expo/issues/37305`
- Problem: signed-out users can still see the wrong screen or route refresh is not reliable when auth state changes.
- Target user: developers who need a tiny local proof before expanding to full auth systems.

## Why this starter exists

This repo intentionally narrows scope to one deterministic flow:

`sign in -> protected screen -> sign out -> redirected away`

By keeping auth local-only and in-memory, the route guard behavior can be isolated from backend/token/storage noise.

## Scope contract

- Keep: Expo Router `Stack.Protected`, one public route, one protected route.
- Exclude: backend calls, token refresh, AsyncStorage/SecureStore, extra auth screens.
