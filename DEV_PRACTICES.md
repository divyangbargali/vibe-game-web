# Development Practices & Coding Standards

## Code Standards and Naming Conventions

### Naming Case Types

| Case Type | Example | Description |
|-----------|---------|-------------|
| PascalCase | UserService, UserCard | Every word starts with a capital letter, no separators |
| camelCase | userId, calculateTotal | First word lowercase, subsequent words capitalized, no separators |
| snake_case | user_id, calculate_total | All lowercase, words separated by underscores |
| UPPER_SNAKE_CASE | MAX_RETRIES, DEFAULT_TIMEOUT | All uppercase, words separated by underscores |
| kebab-case | user-profile, main-header | All lowercase, words separated by hyphens |

### Language-Specific Naming Rules

#### TypeScript/JavaScript

| Element | Case Type | Examples |
|---------|-----------|----------|
| Classes | PascalCase | UserService, PaymentProcessor |
| React Components | PascalCase | UserCard, LoginForm, NavBar |
| Interfaces/Types | PascalCase | User, ApiResponse, AuthConfig |
| Variables | camelCase | userId, isActive, totalAmount |
| Functions | camelCase | calculateTotal(), fetchUserData() |
| Constants | UPPER_SNAKE_CASE | MAX_RETRIES, API_BASE_URL |
| Files (components) | PascalCase | UserCard.tsx, LoginForm.tsx |
| Files (utilities) | kebab-case or camelCase | api-client.ts, formatDate.ts |

### General Naming Guidelines

#### Boolean Names
Always use affirmative prefixes to clearly indicate true/false state

**Common prefixes:**
- is, has, can, should, will

**Examples:**
- `isActive`, `isValid`, `isLoading`
- `hasPermission`, `hasAccess`, `hasChildren`
- `canEdit`, `canRetry`, `canSubmit`

#### Function and Method Names
Use descriptive verb phrases that explain the action. Start with a verb to indicate what the function does.

**Examples:**
- `calculateTotal()`, `fetchUserData()`, `validateInput()`
- `send_email()`, `process_payment()`, `update_user()`

#### Descriptive Naming
Choose clear, descriptive names for all identifiers. Avoid unnecessary abbreviations unless widely understood. Prefer readability over brevity.

**Good:** description, configuration, environment
**Avoid:** desc, config, env (unless standard in context)

#### Acronym Casing
Treat acronyms as words for consistency. Avoid all-caps acronyms within identifiers.

**Good:** HttpResponse, httpResponse, userId, apiKey
**Avoid:** HTTPResponse, userID, APIKey

### TypeScript/JavaScript Best Practices

- Use 2-space indentation (or follow Prettier defaults)
- Use camelCase for functions and variables
- Do not use I prefix for interfaces (e.g. use User, not IUser)
- Define interfaces/types for all data structures and function signatures
- Use const by default; use let only when reassignment is needed

### Framework-Specific Conventions

#### Next.js (App Router)

| Element | Case Type | Examples | Notes |
|---------|-----------|----------|-------|
| Page files | page.tsx | app/dashboard/page.tsx | Always named page.tsx or page.jsx |
| Layout files | layout.tsx | app/dashboard/layout.tsx | Always named layout.tsx or layout.jsx |
| Route folders | kebab-case | app/user-profile/, app/order-history/ | Folder names become URL routes |
| API routes | route.ts | app/api/users/route.ts | Always named route.ts or route.js |
| Loading states | loading.tsx | app/dashboard/loading.tsx | Always named loading.tsx |
| Error boundaries | error.tsx | app/dashboard/error.tsx | Always named error.tsx |
| Not found pages | not-found.tsx | app/not-found.tsx | Always named not-found.tsx |
| Server Components | PascalCase | UserList.tsx, ProductCard.tsx | Default in App Router |
| Client Components | PascalCase with 'use client' | InteractiveButton.tsx | Must include directive at top |
| Server Actions | camelCase | createUser, updateProfile | Typically in actions.ts files |
| Metadata exports | metadata | export const metadata = {...} | For SEO and page metadata |

**Additional Notes:**
- Use (group-name) folders for route grouping without affecting URL structure
- Use [param] for dynamic route segments
- Use [...slug] for catch-all routes
- Keep server and client components clearly separated

---

## Development Practices

### Performance Optimization

#### Code Splitting and Lazy Loading

**Next.js:** Use dynamic imports for code splitting routes and heavy components
**React Native:** Implement lazy loading for screens not immediately needed

- Load third-party libraries on-demand when possible
- Use React.lazy() and Suspense for component-level code splitting

#### Skeleton Loaders and Loading States

Use skeleton loaders instead of generic spinners for better perceived performance. Skeleton loaders should mimic the actual content layout (cards, lists, text blocks).

**Show skeletons during:**
- Initial data loading
- Page transitions

**Combine skeleton loaders with Suspense boundaries in React**

**Implementation Guidelines:**
- Match skeleton dimensions to actual content
- Use subtle animations (shimmer/pulse effects) to indicate loading state
- Show skeletons for the expected duration of the load
- Replace skeletons with actual content smoothly (fade-in transitions)

**Use different skeleton patterns for different content types:**
- **Text:** Multiple lines with varying widths
- **Images:** Gray rectangles with aspect ratio matching real images
- **Cards:** Complete card structure with placeholder elements
- **Lists:** Repeated skeleton items matching list item structure

**Best Practices:**
- Don't mix skeleton loaders with spinners on the same screen
- Keep skeleton animations lightweight for performance
- Consider progressive loading: show skeleton → partial data → complete data
- Use skeleton loaders for anticipated content, spinners for indeterminate loading
- In React Native, use react-native-skeleton-placeholder or similar libraries
- In Next.js/React, create reusable skeleton components per design system

#### Image Optimization

- Use Next.js Image component with automatic optimization
- Implement lazy loading for images below the fold
- Use appropriate image formats (WebP, AVIF) with fallbacks
- Compress and resize images before uploading
- Use CDN for serving images

### Caching Strategies

#### Frontend Caching

**React Query/TanStack Query:**
- Use for automatic caching, background refetching, and stale-while-revalidate patterns
- Set staleTime and cacheTime based on data volatility
- Use query invalidation for real-time updates

**SWR (Stale-While-Revalidate):**
- Alternative to React Query for simpler use cases

**Service Workers:**
- Cache static assets and API responses for offline support
- Use workbox for easier service worker implementation

**Browser Cache:**
- Set appropriate Cache-Control headers on responses

---

## Application to Vibe Coding Web Game

When developing the Shape Match Game, follow these standards:

### Component Naming
- Game state management: `GameState` interface
- Shape components: `Circle.tsx`, `Square.tsx`, `Triangle.tsx`, etc.
- Game logic: `useGameLogic()`, `calculateScore()`, `handleShapeAnimation()`
- Utilities: `audio-generator.ts`, `shape-renderer.ts`

### Game Variables
- Game state: `isGameOver`, `hasWon`, `canPlaySound`
- Timing: `ANIMATION_INTERVAL`, `GROWTH_SPEED`, `TOLERANCE_RANGE`
- UI values: `currentScore`, `missCount`, `shapeSize`

### Game Functions
- Shape operations: `generateRandomShape()`, `updateShapeSize()`, `validateShapeMatch()`
- Audio operations: `playSuccessSound()`, `playMissSound()`, `generateAudioWave()`
- Game lifecycle: `initializeGame()`, `startGameLoop()`, `endGame()`

