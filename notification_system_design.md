# System Design - Campus Notifications

## Architecture Overview

The system consists of a Frontend Next.js application and a reusable centralized logging middleware package.

### Clean Architecture Layers

1. **Presentation Layer**: React Components (`src/components`, `src/features`, `src/app`). Employs Material UI for highly customizable, robust, and accessible building blocks.
2. **State Management Layer**: Handled globally via **Zustand** (for transient states like viewed notifications, pagination, filters) and **TanStack React Query** (for robust asynchronous data fetching, caching, and background synchronization).
3. **Service / API Layer**: Encapsulated Axios clients configured to handle request/response interceptors, including integrations with the custom logging middleware.
4. **Middleware Layer**: A decoupled `logging_middleware` package that abstracts sending logs to the central `evaluation-service`.

## API Flow

1. **Fetching Notifications**:
   - Component triggers `useQuery`.
   - React Query calls `fetchNotifications` in the API service.
   - Axios sends `GET /evaluation-service/notifications`.
   - Logging middleware automatically intercepts the request and response, logging `info` via `POST /evaluation-service/logs`.
   - Success/error is managed gracefully, passing data down to the Priority Algorithm.

2. **Logging Flow**:
   - Throughout the app, the custom `Log(stack, level, packageName, message)` function is invoked instead of `console.log`.
   - `Log` utilizes an independent Axios instance to fire off logs without blocking the main application flow.

## Priority Algorithm

The evaluation requirements demand maintaining the top 10 notifications efficiently with priority logic:
`Placement > Result > Event` and breaking ties via the most recent timestamp.

**Implementation**: 
We utilize a **Min-Heap (Priority Queue)** approach instead of naive `.sort()` mapping over large arrays.
- **Priority Mapping**: Placement (3), Result (2), Event (1).
- **Insertion**: For each incoming notification, we insert into the Min Heap.
- **Eviction**: If the heap exceeds 10 elements, we extract the minimum element (the lowest priority, or oldest if ties exist).
- This guarantees `O(N log K)` time complexity (where `K=10`), far superior to `O(N log N)` full-array sorts.

## State Management

- **Zustand** is chosen for its minimalistic, boilerplate-free API to handle client-side preferences (filters, viewed state mappings using a `Set` or `Record` object).
- **React Query** manages the server state, caching notifications efficiently and enabling effortless retry mechanics on failures.

## Performance Optimizations

- **Memoization**: Heavy usages of `useMemo` for derived states and `useCallback` for event handlers.
- **Priority Queue**: Eliminates full-array sorts.
- **Code Splitting**: Dynamic imports for modals or specific heavy icons if needed.

## Error Handling

- **Error Boundaries**: Catching rendering exceptions globally to prevent total app crashes.
- **Axios Interceptors**: Global catch mechanisms for HTTP errors, which will be inherently logged to the server via the middleware.
- **Graceful Fallbacks**: Showing Error UI components or Snackbar alerts instead of raw JSON traces to the user.
