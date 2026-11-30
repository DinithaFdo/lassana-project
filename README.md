# Student Management System

## Overview

A clean, responsive single-page Student Management System built with React, Vite, and Tailwind CSS v4. The application integrates with the DummyJSON Users API to list, search, filter, sort, paginate, add, update, and delete student records with accessible UI patterns and straightforward state management.

## Implemented Features

- **Student Directory Table**: Displays student photo (with initials fallback on missing or broken URLs), full name, gender, email, university, and row actions.
- **Create, Update, and Delete**:
  - Reusable modal dialog (built on native `<dialog>`) and form shared between Add Student and Update Student flows.
  - Centralized field validation with inline error messages and accessible ARIA attributes.
  - Native `window.confirm()` confirmation dialogs before updating or deleting records.
- **Debounced Search**: 300ms debounced search across first name, last name, full name, email, and university.
- **Filtering and Sorting**: Filter by gender and dynamically generated university options, sort alphabetically by name (A–Z / Z–A), and clear active filters in one click.
- **Client-Side Pagination**: Configurable page size (10 default, 20, 50), Previous/Next controls, compact page numbers with ellipsis, and automatic page adjustment when deleting the last record on a page.
- **Toast Notifications and States**: Sonner notifications for load and mutation outcomes, plus dedicated loading, empty, and retryable error states.

## Technology Stack

- **React 19** (JavaScript / JSX)
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Sonner** (toast notifications)
- **Native Fetch API** (`async/await` + `AbortController`)
- **pnpm** (package manager)
- **Node.js built-in test runner** (`node --test`)

## Getting Started

### Prerequisites

- Node.js 20+ (verified on Node.js v24.13.1)
- pnpm 10+ (verified on pnpm 10.30.2)

### Installation

```bash
git clone <repository-url>
cd student-management-system
pnpm install
pnpm dev
```

### Environment Variables

Create a `.env` file in the project root if you want to override the default API base URL (see `.env.example`):

```env
VITE_API_BASE_URL=https://dummyjson.com
```

If `VITE_API_BASE_URL` is omitted, the application defaults to `https://dummyjson.com`. Note that Vite environment variables are embedded in the client bundle and must never contain secrets.

### Available Scripts

- `pnpm dev` — Start the local Vite development server
- `pnpm lint` — Run ESLint across the project
- `pnpm test` — Run unit tests for validation and utility functions using `node --test`
- `pnpm build` — Build the production bundle into `dist/`
- `pnpm preview` — Preview the production build locally

## Project Folder Structure

```text
├── public/
├── src/
│   ├── components/
│   │   └── common/
│   │       ├── Avatar.jsx
│   │       ├── Button.jsx
│   │       ├── EmptyState.jsx
│   │       ├── ErrorState.jsx
│   │       ├── LoadingState.jsx
│   │       ├── Modal.jsx
│   │       └── Pagination.jsx
│   ├── config/
│   │   └── api.js
│   ├── features/
│   │   └── students/
│   │       ├── components/
│   │       │   ├── StudentForm.jsx
│   │       │   ├── StudentFormModal.jsx
│   │       │   ├── StudentTable.jsx
│   │       │   ├── StudentTableRow.jsx
│   │       │   └── StudentToolbar.jsx
│   │       ├── hooks/
│   │       │   └── useStudents.js
│   │       ├── utils/
│   │       │   ├── studentUtils.js
│   │       │   └── studentValidation.js
│   │       ├── constants.js
│   │       └── StudentsPage.jsx
│   ├── hooks/
│   │   └── useDebounce.js
│   ├── services/
│   │   ├── apiClient.js
│   │   └── studentService.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/
│   ├── studentUtils.test.js
│   └── studentValidation.test.js
├── .env.example
├── eslint.config.js
├── index.html
├── package.json
├── pnpm-lock.yaml
└── vite.config.js
```

## API Endpoints

Base URL: `https://dummyjson.com`

| Operation | Method | Endpoint |
|---|---|---|
| Fetch students | `GET` | `/users?limit=0&select=id,firstName,lastName,gender,email,image,university` |
| Add student | `POST` | `/users/add` |
| Update student | `PUT` | `/users/:id` |
| Delete student | `DELETE` | `/users/:id` |

## Architecture and Design Decisions

- **Native Fetch API & Centralized Services**: `apiClient.js` wraps `fetch` with consistent URL building, JSON serialization, `AbortSignal` support, and structured `ApiError` handling. `studentService.js` owns endpoint paths, query parameters (`URLSearchParams`), and student normalization so UI components never construct URLs or headers.
- **Custom Hooks (`useStudents`, `useDebounce`)**: `useStudents` encapsulates initial fetching, request cancellation, loading/error states, and immutable local state synchronization. `useDebounce` delays search filtering by 300ms while keeping the input responsive.
- **Derived Client-Side Processing**: Search, gender/university filtering, sorting (`localeCompare`), and pagination are derived via `useMemo` from the single `students` array rather than synchronized across multiple state variables.
- **Reusable Components**: Presentational components (`Button`, `Modal`, `Avatar`, `Pagination`, `LoadingState`, `EmptyState`, `ErrorState`) contain no student-specific business logic. `StudentForm` and `StudentFormModal` handle both creation and editing.
- **Minimal Dependencies**: Only `react`, `react-dom`, `sonner`, `tailwindcss`, and `@tailwindcss/vite` are used, avoiding unnecessary state, table, or form library overhead.

## DummyJSON API Limitations

DummyJSON is a mock REST API: `POST`, `PUT`, and `DELETE` requests simulate responses without persisting changes on the remote server.

To handle this intentionally:

- The full student collection is fetched once on initial load and stored in React state.
- Mutations send real API requests first and update local React state only after a successful response (without refetching, which would overwrite local changes).
- Newly created students receive a unique client-side `crypto.randomUUID()` identifier and an `isLocal: true` flag so they can be updated and deleted locally without sending invalid `PUT`/`DELETE` requests for non-existent server IDs.
- All changes remain in memory for the current browser session and reset on page refresh.

## Testing and Verification

Run automated unit tests for pure validation and filtering/pagination utilities:

```bash
pnpm test
```

Run linting and production build checks:

```bash
pnpm lint
pnpm build
pnpm preview
```

Verified in this workspace:
- `pnpm test`: 9/9 unit tests passing (`studentUtils.test.js` and `studentValidation.test.js`).
- `pnpm lint`: 0 errors, 0 warnings.
- `pnpm build`: Production bundle built cleanly to `dist/`.

Interactive browser UI flows (live DummyJSON network calls, modal focus/Escape behavior, responsive layout, and toast rendering) should be manually verified in the browser with `pnpm dev` or `pnpm preview`.

## Deployment to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project in Vercel with the following settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `./`
   - **Install Command**: `pnpm install`
   - **Build Command**: `pnpm build`
   - **Output Directory**: `dist`
3. Add the environment variable in Vercel Project Settings:
   - `VITE_API_BASE_URL=https://dummyjson.com`
4. Deploy. No custom server or rewrite rules are required for this single-page application.

## Live Demo

Not deployed yet — add the Vercel deployment URL here once published.
