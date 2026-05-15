# Codecamp Exercise: Next.js Basics

## Learning Objectives

- Create routes using the App Router file-system convention
- Build layouts that wrap multiple pages
- Understand Server Components vs Client Components
- Use `Link` for client-side navigation
- Create dynamic routes with `[params]`
- Add metadata for SEO

## Exercise Instructions

### Build a Multi-Page Portfolio

1. **Fork** this repository and **clone** your fork
2. Run `npm install` and `npm run dev`
3. Create the pages and layouts described below

#### Step 1: Root Layout (`src/app/layout.tsx`)
- Add a `<nav>` with links to: Home, About, Projects, Contact
- Use `Link` from `next/link` for client-side navigation
- Add a `<footer>` that appears on every page
- Export `metadata` with title and description

#### Step 2: Home Page (`src/app/page.tsx`)
- Create a hero section with your name and tagline
- Add a brief introduction
- This is a Server Component (no "use client" needed)

#### Step 3: About Page (`src/app/about/page.tsx`)
- Write an about section with your background
- Add a skills list
- Export page-specific `metadata`

#### Step 4: Projects Page (`src/app/projects/page.tsx`)
- Display a grid of project cards
- Each card links to a dynamic project detail page
- Use a data array defined in the component

#### Step 5: Dynamic Project Page (`src/app/projects/[slug]/page.tsx`)
- Create a dynamic route that displays a single project
- Use `params.slug` to find the correct project
- Handle "project not found" with `notFound()`
- Generate static params with `generateStaticParams()`

#### Step 6: Contact Page (`src/app/contact/page.tsx`)
- Create a contact form (Client Component with "use client")
- Handle form state with `useState`
- Show a success message on submission

## Acceptance Criteria

- [ ] All 5 pages render at their correct routes
- [ ] Root layout contains navigation and footer
- [ ] Navigation uses `Link` components (not `<a>` tags)
- [ ] Dynamic route `/projects/[slug]` works for each project
- [ ] `notFound()` called for invalid project slugs
- [ ] Contact page uses "use client" and manages form state
- [ ] Each page exports appropriate `metadata`
- [ ] `npm run build` completes without errors

## File Structure

```
codecamp-exercise-nextjs-basics/
├── README.md
├── LICENSE
├── .gitignore
├── package.json
├── next.config.ts
├── tsconfig.json
└── src/
    └── app/
        ├── layout.tsx              # TODO: Root layout with nav
        ├── page.tsx                # TODO: Home page
        ├── about/
        │   └── page.tsx            # TODO: About page
        ├── projects/
        │   ├── page.tsx            # TODO: Projects list
        │   └── [slug]/
        │       └── page.tsx        # TODO: Dynamic project page
        └── contact/
            └── page.tsx            # TODO: Contact form
```

## Commands

```bash
npm install     # Install dependencies
npm run dev     # Start dev server at http://localhost:3000
npm run build   # Build for production
```
