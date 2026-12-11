
# AI Usage Audit – Lab 6 Exercises 0.1 and 0.2

## 1. Project Overview

This project implements React 19 authentication and a real-time social feed.

Technology stack:
- React 19
- Vite
- TypeScript
- Firebase Authentication modular SDK
- Zod runtime validation
- Pusher JS
- Vitest

## 2. AI-Assisted Development

AI assistance was used for:
- Reviewing the project architecture.
- Identifying deprecated React patterns.
- Implementing Firebase modular authentication.
- Designing Zod schemas and TypeScript types.
- Implementing accessible authentication forms.
- Implementing native browser FormData uploads.
- Designing Pusher delta synchronization.
- Writing unit tests.

## 3. Human Verification

The developer is responsible for:
- Reviewing generated code.
- Running TypeScript production builds.
- Running Oxlint.
- Running unit tests.
- Verifying Git commits.
- Testing Firebase and Pusher integrations with valid credentials.

## 4. Technical Compliance

| Requirement | Implementation |
|---|---|
| React 19 | createRoot |
| Strict TypeScript | Strict compiler settings |
| Runtime validation | Zod |
| Firebase modular SDK | Modular imports |
| Accessible forms | Labels and useId |
| Semantic HTML | main, section, article, dialog |
| Native upload | Browser FormData |
| Stable React keys | post._id |
| Real-time updates | Pusher |
| Duplicate prevention | _id-based merge |
| Effect cleanup | Pusher unsubscribe and disconnect |
| Unit testing | Vitest |

## 5. Security Considerations

- No Firebase service account private keys are stored in client code.
- Environment variables use the VITE_ prefix only for public client configuration.
- Incoming Pusher payloads are validated before state updates.
- Authentication credentials are validated before Firebase operations.
- Server-side authorization and upload validation remain backend responsibilities.

## 6. Known Limitations

- Firebase configuration is required for real authentication.
- Pusher credentials are required for real-time updates.
- The /api/posts endpoint requires a compatible backend.
- Production deployment requires backend authorization, validation, and storage configuration.

## 7. Conclusion

The implementation establishes a React 19 client foundation for authentication and real-time social feed functionality. Build, lint, and unit test results must be verified before submission.
