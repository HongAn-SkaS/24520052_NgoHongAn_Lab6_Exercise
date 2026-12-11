
# AI Failure Audit – Lab 6

## 1. TypeScript Schema Narrowing

### Issue
The initial authentication implementation used a conditional expression to select between login and registration schemas.

TypeScript could not safely infer that the parsed credentials contained a username.

### Resolution
Parsing was moved into separate login and registration branches.

### Prevention
Keep schema validation inside the corresponding business logic branch.

## 2. Async Form Event Handling

### Issue
Accessing event.currentTarget after asynchronous operations can be unsafe.

### Resolution
Capture the form element before awaiting Firebase operations.

### Prevention
Store the form reference before asynchronous processing.

## 3. Environment Configuration

### Issue
The application requires Firebase and Pusher configuration.

### Resolution
Documented the required public environment variables in .env.example.

### Prevention
Never commit local environment files or private server credentials.

## 4. Duplicate Real-time Events

### Issue
Pusher may deliver an event for a post already present in client state.

### Resolution
Use _id-based merging to prevent duplicate records.

### Prevention
Validate event payloads and deduplicate before updating state.

## 5. Backend Dependency

### Issue
The frontend upload service requires a compatible API endpoint.

### Resolution
Documented /api/posts as a backend integration requirement.

### Prevention
Verify endpoint contracts and event names against the actual backend before deployment.

## 6. Final Assessment

AI-generated code must be reviewed and validated by the developer.

Build, lint, tests, and runtime integration checks are separate verification requirements.
