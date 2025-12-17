## Title
Add centralized API fetch wrapper with error handling

## Description
### What was changed
Introduced a small `apiFetch` utility that wraps `fetch` and provides consistent JSON parsing and error handling across the app.

### Why it was changed
Direct `fetch` usage scattered across components can lead to duplicated logic and inconsistent error handling. A centralized wrapper improves maintainability and debugging.

### How to test
1. Replace an existing `fetch` call with `apiFetch`.
2. Trigger a successful request and confirm data is returned.
3. Trigger a failing request (non-2xx response) and confirm a descriptive error is thrown.
