# TASK DECOMPOSITION — LAB 6 EXERCISES 0.1–0.2

## Project Rules

- Stack: React 19 + Vite + ES2024.
- TypeScript Strict Mode and Zod runtime validation.
- No legacy React APIs or `window.alert`.
- Prefer semantic HTML and accessible controls.
- Every form input/select must have a label connected through React `useId()`.
- Immutable state updates; no derived filter/sort state in effects.
- Every effect involving timers, listeners, or fetch must clean up.
- More than 10 meaningful, atomic Git commits.

## Work Breakdown Structure (WBS)

| WBS | Task | Main Deliverables | Verification |
|---|---|---|---|
| 0.1 | Inspect existing project and legacy code | Project structure, dependency and bug inventory | Git status, package inspection |
| 0.2 | Modernize React entry point | React 19 `createRoot` | `npm run build` |
| 0.3 | Fix authentication lifecycle | Stable Firebase Auth subscription, no keystroke resubscription | Manual auth testing |
| 0.4 | Modernize Firebase SDK | Firebase v10+ modular imports | TypeScript check |
| 0.5 | Add strict types and Zod schemas | Typed credentials and registration validation | Valid/invalid input tests |
| 0.6 | Fix accessible forms and dialogs | Semantic `<dialog>`, `useId()`, labels, native `onSubmit` | Keyboard and accessibility checks |
| 0.7 | Audit client-side secrets | No hardcoded API secrets; safe Vite environment usage | Source and environment audit |
| 0.8 | Fix browser upload implementation | Native `FormData`, remove Node `form-data`, remove manual multipart boundary | Upload test |
| 0.9 | Fix feed rendering defects | Fix `postDat`, stable `key={post._id}`, remove JSX debug logs | Browser console |
| 0.10 | Improve feed interaction accessibility | Semantic buttons instead of clickable `<div>` | Keyboard testing |
| 0.11 | Implement Pusher delta synchronization | Immutable state updates and `_id` deduplication | Duplicate-event test |
| 0.12 | Implement subscription cleanup | `unbind_all()` and `disconnect()` | Mount/unmount test |
| 0.13 | Final verification and audit | `AI_AUDIT.md`, build/type/lint/test results | All checks pass |

## Git Commit Plan

1. `docs(lab6): add exercise task decomposition`
2. `chore(lab6): audit project structure and dependencies`
3. `fix(ex0.1): migrate React entry point to createRoot`
4. `fix(ex0.1): stabilize Firebase auth subscription lifecycle`
5. `refactor(ex0.1): migrate Firebase to modular SDK`
6. `feat(ex0.1): add strict credential types and Zod schemas`
7. `fix(ex0.1): implement accessible dialog and form handling`
8. `security(ex0.1): isolate client environment configuration`
9. `fix(ex0.2): replace Node form-data with browser FormData`
10. `fix(ex0.2): repair post reference and stable feed keys`
11. `refactor(ex0.2): use semantic accessible feed actions`
12. `feat(ex0.2): implement Pusher delta synchronization`
13. `fix(ex0.2): clean up Pusher subscriptions on unmount`
14. `docs(lab6): add AI audit and verification results`

## Completion Criteria

- [ ] Exercise 0.1 requirements completed.
- [ ] Exercise 0.2 requirements completed.
- [ ] All project rules respected.
- [ ] No legacy API or browser runtime errors.
- [ ] No leaked secrets or missing React keys.
- [ ] Build, TypeScript, lint, and available tests pass.
- [ ] `AI_AUDIT.md` completed.
- [ ] At least 11 meaningful commits created.



## Exercise 0.1 – Authentication

- [x] Initialize React 19 and Vite.
- [x] Configure strict TypeScript.
- [x] Replace legacy React rendering with createRoot.
- [x] Configure Firebase modular SDK.
- [x] Define Zod authentication schemas.
- [x] Implement authentication state hook.
- [x] Implement accessible login and registration dialog.
- [x] Use native form submission.
- [x] Configure environment variable examples.

## Exercise 0.2 – Social Feed

- [x] Define Post schema and TypeScript type.
- [x] Implement native FormData upload service.
- [x] Implement Post Composer.
- [x] Implement semantic Post Card.
- [x] Implement Social Feed.
- [x] Implement Pusher real-time subscription.
- [x] Implement delta updates and duplicate prevention.
- [x] Implement Pusher cleanup.
- [x] Implement unit tests for post merging.

## Final Verification

- [ ] Production build passes.
- [ ] Oxlint passes.
- [ ] Unit tests pass.
- [ ] Git working tree is clean.
- [ ] Firebase runtime integration verified.
- [ ] Pusher runtime integration verified.
- [ ] Backend upload integration verified.
