# PRD — User Profiles (Microsoft Entra ID)

## 1. Summary
Corporate-style user identity backed by Microsoft Entra ID (Azure AD) single sign-on. Employees log in with their existing company Microsoft account; profiles show real directory info (display name, department, job title, and other corporate fields) pulled from Entra/Microsoft Graph, plus their activity on the Innovation Hub (ideas posted, comments). Every post also shows which department it came from. Matches the "strict corporate, not entertainment" tone already decided for this app (`ralph/init_front/PRD.md` section 4).

## 2. Status
**Mock version built.** A stand-in "sign in as one of a few preset test accounts" flow is implemented in `frontend/` (see `stories.json`, `UP-001`…`UP-006`, all done), gating the whole app behind sign-in and attributing new ideas/comments to the chosen identity. This mimics the real Entra ID flow for local testing/demoing only — it is **not** real authentication. Real Microsoft Entra ID/MSAL integration (sections 3.1–3.2, Graph API data, department-on-posts snapshotting, `/u/:id` profile pages) remains PRD-only, blocked on Open Question 1 (App Registration).

## 3. Non-Goals (for now)
- No self-service editing of name/department/job title — that data comes from Entra ID (the company directory), it's authoritative and read-only here.
- No role-based permissions/admin features tied to department yet — department is shown for context/identity only, not used for access control in this phase.
- No custom avatar upload — use the Entra profile photo via Graph API if available, otherwise fall back to initials.
- No offline/guest access — using the app requires a company Microsoft account to identify who's posting. (This supersedes the "no auth yet" assumption used in `ralph/category_hubs/PRD.md` — see Dependency Note in section 5.)

## 4. Core Features

### 3.1 Microsoft Entra ID Login
- [ ] Sign-in with Microsoft (MSAL) required to use the app — no anonymous/local-only identity
- [ ] On login, fetch the user's profile via Microsoft Graph (`/me`): display name, department, job title, email, office location, manager, profile photo
- [ ] Session persists across reloads via standard MSAL token cache / silent refresh

### 3.2 Profile Page
- [ ] Shows display name, profile photo (or initials fallback), and corporate info: department, job title, email, office location, manager
- [ ] Lists ideas authored by them (reuse `IdeaCard`)
- [ ] Lists comments authored by them, each linking back to its parent idea
- [ ] Simple stats: idea count, total votes received across their ideas, comment count

### 3.3 Department Shown on Posts
- [ ] Idea cards and idea detail show the author's department alongside their name (e.g. "Vugar Eyvazov · Engineering")
- [ ] Department is captured on the idea at creation time (snapshot from the poster's profile at that moment), same pattern as the existing `author` field — so a post's department stays historically accurate even if the person later transfers departments
- [ ] Department is usable as an additional feed filter alongside existing tag/category filters (see `ralph/category_hubs/PRD.md`)

### 3.4 Author Identity Everywhere
- [ ] Author name on idea cards, idea detail, and comments becomes a clickable link to `/u/:id`, using the stable Entra object id (not display name) as the identifier — avoids slug/collision issues entirely
- [ ] New ideas/comments are authored using the logged-in user's real display name and department automatically — no manual "who am I" step

## 5. Data Model
```ts
type CurrentUser = {
  id: string              // Entra object id
  displayName: string
  department: string | null
  jobTitle: string | null
  officeLocation: string | null
  manager: string | null
  email: string
  photoUrl: string | null
}

type Idea = {
  // ...existing fields
  authorId: string         // Entra object id, replaces free-text author as source of truth
  authorDepartment: string | null   // snapshot at creation time
}

type Comment = {
  // ...existing fields
  authorId: string
  authorDepartment: string | null   // snapshot at creation time
}
```

## 6. Dependency Note (important)
This is a much bigger change than the earlier local-identity draft of this PRD — it introduces real authentication. It supersedes the local-only identity assumption used in `ralph/category_hubs/PRD.md` (category subscriptions currently planned as `localStorage`-only). Once real Entra auth exists, subscriptions should ideally move to being tied to the authenticated user rather than the browser — worth revisiting `ralph/category_hubs/PRD.md` once this lands.

## 7. Tech Notes
- `@azure/msal-react` + `@azure/msal-browser` for the React side
- Requires a Microsoft Entra App Registration (client ID, tenant ID, redirect URI) in the company's Azure tenant — this is an infra/config step, not something buildable purely client-side.
- Microsoft Graph `/me` call for department/job title/manager/photo — needs at least the `User.Read` scope (photo and manager may need additional Graph permissions/consent)

## 8. Pages / Routes
- `/u/:id` — public profile view for any author (by Entra object id)
- Login handled by MSAL redirect/popup flow, not a dedicated app route

## 9. Acceptance Criteria
- Acceptance criteria is that all E2E tests pass — Playwright coverage to be added to `ralph/playwright_tests`. Note: E2E tests against real Entra login typically need a test-tenant account or a mocked auth provider in the test environment — actual approach depends on what IT/identity can provide.
