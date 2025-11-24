# Authentication System Documentation

This document explains how authentication works in this Next.js project in simple terms. The system is designed with **security** and **performance** in mind, using server-side authentication with HTTP-only cookies.

---

## Table of Contents

- [Overview](#overview)
- [How It Works](#how-it-works)
- [Authentication Flow](#authentication-flow)
- [Key Concepts](#key-concepts)
- [File Structure](#file-structure)
- [Security Features](#security-features)
- [Common Scenarios](#common-scenarios)

---

## Overview

### What is Authentication?

Authentication is the process of verifying who a user is. In this project, we use **JWT (JSON Web Tokens)** stored in **HTTP-only cookies** to keep track of logged-in users.

### Our Approach

This project uses a **server-side authentication** strategy, which means:

1. Authentication checks happen on the server (not in the browser)
2. Tokens are stored in secure cookies that JavaScript cannot access on the client side
3. Public pages stay fast with Server-Side Rendering (SSR)
4. Private pages are protected automatically

---

## How It Works

### The Big Picture

```
User → Login → Server validates → Token stored in cookie → User can access private pages
```

Let's break this down step by step.

---

## Authentication Flow

### 1. **User Visits the Website**

When a user first visits your website, they land on **public pages** (like home, about, contact). These pages:

- ✅ Don't require authentication
- ✅ Render on the server (fast and SEO-friendly)
- ✅ Don't check if the user is logged in

**Why?** We want public pages to be fast and available to everyone, including search engines.

**Example:** When visiting `/about`, the page loads immediately without any authentication checks.

---

### 2. **User Tries to Access Private Pages**

When a user navigates to a **private page** (like `/dashboard` or `/account`), something special happens:

**The Private Layout Guard (Server-Side)**

- **File:** `src/app/(private)/layout.tsx`
- **What it does:**
  1. Before showing the page, it calls `getAuth()` to check if the user is logged in
  2. If **not logged in** → Redirect to homepage
  3. If **logged in** → Show the page and provide user data to child components

```typescript
// Simplified version
export default async function Layout({ children }) {
  const auth = await getAuth(); // Check authentication on server

  if (!auth.loggedIn) {
    redirect("/"); // Send user to homepage
  }

  return <AuthProvider auth={auth}>{children}</AuthProvider>;
}
```

**Key Point:** This check happens on the **server** before the page even reaches the browser. The user never sees the private page if they're not logged in.

---

### 3. **User Logs In**

**What happens during login:**

1. **User submits credentials** (phone and password) in the login form
2. **Login form sends data** to `/api/auth/login` (our Next.js API route)
3. **Our API route** forwards credentials to the backend server
4. **Backend validates** the credentials and sends back a JWT token
5. **Our API route** stores the token in an HTTP-only cookie
6. **User is redirected** to the dashboard

**Files involved:**

- `src/app/(public)/login/Login.tsx` - The login form (client-side)
- `src/app/api/auth/login/route.ts` - The login API endpoint (server-side)

**The HTTP-Only Cookie:**

```typescript
res.cookies.set("access_token", token, {
  httpOnly: true, // JavaScript cannot access this cookie on the client side
  secure: true, // Only sent over HTTPS in production
  sameSite: "lax", // Protection against CSRF attacks
  path: "/", // Available for all routes
  maxAge: 60 * 60 * 24 * 7, // Expires in 7 days
});
```

**Why HTTP-only?** This means hackers can't steal the token using JavaScript, even if they inject malicious code into your site (XSS protection).

---

### 4. **Server Checks Authentication**

Every time a request needs authentication, the server checks the cookie:

**File:** `src/lib/auth.ts`

```typescript
export const getAuth = async () => {
  // Read the cookie (only possible on server)
  const cookieStore = await cookies();
  const access_token = cookieStore.get("access_token")?.value;

  if (access_token) {
    // Verify the token is valid and not expired
    const user = getDecodedToken(access_token);
    if (user) {
      return { loggedIn: true, user: user };
    }
  }

  return { loggedIn: false, user: null };
};
```

**Key Functions:**

- `getAuth()` - Checks if user is logged in (server-side only)
- `getDecodedToken()` - Verifies and decodes the JWT token

---

### 5. **Making API Requests**

When the app needs to call the backend API (like fetching user data), it uses `axiosInstance`:

**File:** `src/lib/api.ts`

The `axiosInstance` automatically:

1. Reads the `access_token` cookie
2. Adds it to the request headers as `Authorization: Bearer <token>`
3. Sends the request to the backend

```typescript
// This happens automatically
axiosInstance.interceptors.request.use(async (config) => {
  const access_token = cookieStore.get("access_token")?.value;

  if (access_token) {
    config.headers.Authorization = `Bearer ${access_token}`;
  }

  return config;
});
```

**Example usage:**

```typescript
// In src/app/api/users/route.ts
export async function GET(request: Request) {
  const response = await axiosInstance.get(`/users`);
  // Token is automatically included in the request
  return NextResponse.json(response.data);
}
```

---

### 6. **Using User Data in Components**

Once a user is logged in and on a private page, components can access user information using the `useAuth()` hook:

**File:** `src/app/(private)/dashboard/Dashboard.tsx`

```typescript
"use client";

import { useAuth } from "@/providers/AuthProvider";

export default function Dashboard() {
  const { user, loggedIn } = useAuth();

  return (
    <div>
      <h1>Welcome, {user?.userName}!</h1>
    </div>
  );
}
```

**How does this work?**

1. The private layout fetches user data on the server using `getAuth()`
2. It passes this data to `<AuthProvider>`
3. `<AuthProvider>` makes the data available to all child components
4. Any component can use `useAuth()` to access the data

---

### 7. **User Logs Out**

**What happens during logout:**

1. User clicks the logout button
2. App calls `/api/auth/logout`
3. The API route deletes the cookie
4. User is redirected to homepage

**File:** `src/app/api/auth/logout/route.ts`

```typescript
export async function GET(request: Request) {
  const cookieStore = await cookies();
  // Delete the cookie by setting it to empty with negative maxAge
  cookieStore.set("access_token", "", { maxAge: -1, path: "/" });

  return NextResponse.json({ message: "Logged out" });
}
```

---

## Key Concepts

### 1. Server-Side vs Client-Side

**Server-Side** (runs on the server before HTML is sent):

- ✅ Secure - cookies are only accessible here
- ✅ Fast - no loading spinners
- ✅ SEO-friendly - search engines can read the content
- ❌ Cannot use React hooks like `useState`, `useEffect`

**Client-Side** (runs in the browser):

- ✅ Interactive - can use all React features
- ✅ Can respond to user actions immediately
- ❌ Not as secure - exposed to browser environment
- ❌ Not SEO-friendly for dynamic content

---

### 2. Why No Auth Context in Public Pages?

**The Problem:**

React Context (like `AuthProvider`) requires client-side rendering. If we add it to public pages, those pages become client-side rendered, which means:

- ❌ Slower initial load
- ❌ Bad for SEO (search engines see loading spinners)
- ❌ No server-side rendering benefits

**Our Solution:**

- **Public pages:** Stay server-side rendered (no context)
- **Private pages:** Use context (already client-side for interactivity)

**What if we need auth in public pages?**

We call `getAuth()` directly in the server component:

```typescript
// In src/app/(public)/login/page.tsx
export default async function LoginPage() {
  const auth = await getAuth(); // Server-side check

  if (auth.loggedIn) {
    redirect("/dashboard"); // Already logged in? Go to dashboard
  }

  return <Login />;
}
```

---

### 3. Route Groups

The project uses Next.js **route groups** to organize pages:

- `(public)` - Pages anyone can access (home, about, login)
- `(private)` - Pages only logged-in users can access (dashboard, account)

The parentheses mean these folders don't affect the URL. For example:

- `src/app/(public)/about/page.tsx` → URL: `/about` (not `/public/about`)
- `src/app/(private)/dashboard/page.tsx` → URL: `/dashboard` (not `/private/dashboard`)

**Why is this useful?**

Each group can have its own layout:

- `(public)/layout.tsx` - No authentication required
- `(private)/layout.tsx` - Checks authentication and provides user context

---

## File Structure

### Authentication Files

```
src/
├── app/
│   ├── (public)/                # Public pages (no auth required)
│   │   ├── layout.tsx           # Public layout (no auth checks)
│   │   ├── page.tsx             # Homepage
│   │   └── login/
│   │       ├── page.tsx         # Login page (server: redirects if logged in)
│   │       └── Login.tsx        # Login form (client: handles form submission)
│   │
│   ├── (private)/               # Private pages (auth required)
│   │   ├── layout.tsx           # 🔐 AUTH GUARD: Checks auth & provides context
│   │   ├── dashboard/
│   │   │   ├── page.tsx         # Dashboard page wrapper
│   │   │   └── Dashboard.tsx    # Dashboard component (uses useAuth hook)
│   │   └── account/
│   │       └── page.tsx         # Account page
│   │
│   └── api/
│       └── auth/
│           ├── login/
│           │   └── route.ts     # 🔑 LOGIN: Sets HTTP-only cookie
│           └── logout/
│               └── route.ts     # 🚪 LOGOUT: Clears cookie
│
├── lib/
│   ├── auth.ts                  # 🛡️ AUTH UTILITIES:
│   │                            #   - getAuth() - Check if user is logged in
│   │                            #   - getDecodedToken() - Verify JWT token
│   └── api.ts                   # 🌐 API CLIENT:
│                                #   - axiosInstance - Auto-adds auth token
│                                #   - resolveServerApiError() - Error handling
│
├── providers/
│   └── AuthProvider.tsx         # 📦 AUTH CONTEXT: Provides user data to components
│
└── types/
    └── auth.ts                  # 📝 TYPE DEFINITIONS: Auth and User types
```

---

## Security Features

### 1. HTTP-Only Cookies 🍪

**What:** Cookies that JavaScript cannot access.

**Why:** Even if a hacker injects malicious JavaScript into your site (XSS attack), they cannot steal the authentication token.

```typescript
httpOnly: true; // JavaScript cannot read this cookie
```

---

### 2. Secure Flag 🔒

**What:** Cookie only sent over HTTPS in production.

**Why:** Prevents attackers from intercepting the token on public WiFi (man-in-the-middle attacks).

```typescript
secure: process.env.NEXT_PUBLIC_ENV !== "development";
```

---

### 3. SameSite Protection 🛡️

**What:** Cookie only sent to requests from your own website.

**Why:** Prevents other websites from making requests with your cookie (CSRF attacks).

```typescript
sameSite: "lax";
```

---

### 4. Token Expiration ⏱️

**What:** Tokens automatically expire after 7 days.

**Why:** Even if a token is stolen, it won't work forever.

```typescript
maxAge: 60 * 60 * 24 * 7; // 7 days in seconds
```

---

### 5. Server-Side Token Verification ✅

**What:** Token is verified on the server, not in the browser.

**Why:** Users cannot fake authentication by modifying client-side code.

```typescript
// In src/lib/auth.ts
const decoded = jwt.verify(token, secret); // Runs on server only
```

---

### 6. Automatic Token Attachment 📎

**What:** `axiosInstance` automatically adds the token to API requests.

**Why:** You don't have to manually handle tokens in every API call (less chance of mistakes).

---

### 7. 401 Error Handling 🚨

**What:** If the backend says the token is invalid (401 error), we automatically clear the cookie.

**Why:** Prevents users from being stuck in a broken auth state.

```typescript
// In src/lib/api.ts
if (statusCode === 401) {
  response.cookies.set("access_token", "", { maxAge: -1 });
}
```

---

## Common Scenarios

### Scenario 1: New User Visits the Site

```
1. User goes to https://yoursite.com
2. Server renders homepage (public page)
3. No authentication check → Page loads immediately
4. User can browse public pages freely
```

---

### Scenario 2: User Logs In

```
1. User goes to /login
2. Server checks: already logged in? → If yes, redirect to /dashboard
3. If not logged in → Show login form
4. User enters phone and password
5. Form submits to /api/auth/login
6. API validates credentials with backend
7. Backend returns JWT token
8. API stores token in HTTP-only cookie
9. User redirected to /dashboard
10. Private layout verifies cookie
11. Dashboard page loads with user data
```

---

### Scenario 3: Logged-In User Navigates

```
1. User clicks link to /account
2. Private layout checks authentication:
   - Reads cookie
   - Verifies token
   - Extracts user data
3. If valid → Render page with user context
4. If invalid → Redirect to homepage
```

---

### Scenario 4: Token Expires

```
1. User's token expires (after 7 days)
2. User tries to access /dashboard
3. Private layout checks authentication:
   - Reads cookie
   - Tries to verify token
   - Verification fails (expired)
4. User redirected to homepage
5. User needs to log in again
```

---

### Scenario 5: API Request with Auth

```
1. Dashboard component needs to fetch user list
2. Calls /api/users (your Next.js API route)
3. API route uses axiosInstance.get('/users')
4. axiosInstance automatically:
   - Reads access_token cookie
   - Adds "Authorization: Bearer <token>" header
5. Backend receives request with token
6. Backend verifies token and returns data
7. API route returns data to component
```

---

### Scenario 6: API Returns 401 Error

```
1. User makes API request
2. Backend returns 401 (token invalid/expired)
3. resolveServerApiError() catches this:
   - Clears the cookie
   - Returns error response
4. User redirected to homepage on next navigation
5. User needs to log in again
```

---

### Scenario 7: User Logs Out

```
1. User clicks logout button in dashboard
2. Component calls /api/auth/logout
3. API route deletes the cookie
4. Page reloads
5. Private layout checks authentication
6. No valid cookie found
7. User redirected to homepage
```

---

## Type Definitions

The project uses TypeScript to ensure type safety:

**File:** `src/types/auth.ts`

```typescript
export interface Auth {
  loggedIn: boolean; // Is the user logged in?
  user: User | null; // User details (null if not logged in)
}

export type User = {
  userId: string; // Unique user identifier
  userName: string; // Display name
};
```

---

## Environment Variables

The authentication system requires these environment variables:

```env
# JWT Secret (used to verify tokens)
JWT_SECRET=your-base64-encoded-secret-here

# Environment (affects cookie security)
NEXT_PUBLIC_ENV=development

# Backend API URL
API_BASE_URL=http://localhost:8000

# Frontend URL (for redirects)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Summary

### The Authentication Journey

1. **Public Pages** → No auth checks, fast and SEO-friendly
2. **Private Pages** → Auth checked on server, redirects if not logged in
3. **Login** → Credentials sent to backend, token stored in HTTP-only cookie
4. **Token Storage** → Secure cookie that JavaScript cannot access
5. **Auth Context** → Only in private pages, provides user data to components
6. **API Requests** → Token automatically included in headers
7. **Logout** → Cookie deleted, user redirected to homepage

### Key Takeaways

✅ **Security First**: HTTP-only cookies, server-side verification, automatic token handling

✅ **Performance**: Public pages stay fast with SSR, private pages get user context

✅ **User Experience**: Automatic redirects, seamless authentication, clear error handling

✅ **Developer Experience**: Simple hooks (`useAuth`), automatic token management, type-safe code

---

## Need Help?

If you're new to the project:

1. **To check if a user is logged in (server-side):**

   ```typescript
   const auth = await getAuth();
   if (auth.loggedIn) {
     // User is logged in
   }
   ```

2. **To access user data in a component (private pages only):**

   ```typescript
   const { user, loggedIn } = useAuth();
   console.log(user?.userName);
   ```

3. **To make an authenticated API request:**

   ```typescript
   const response = await axiosInstance.get("/some-endpoint");
   // Token is automatically included
   ```

4. **To protect a new page:**

   - Put it in `src/app/(private)/` folder
   - The layout will automatically protect it

5. **To create a new public page:**
   - Put it in `src/app/(public)/` folder
   - No authentication required
