# Fieldnotes — Editorial Blog

A responsive, editorial-style blog built with **Nuxt 4**, **Vue 3**, **TypeScript**, and **Tailwind CSS 4**. Fieldnotes is designed for thoughtful writing about software, technology, creativity, and the craft of building useful digital experiences.

The blog is authored by **Meldencio Czarlemagne Corrales**.

## Features

- **Editorial homepage** with a featured story, article listing, About section, and newsletter form.
- **Dynamic article pages** powered by Nuxt file-based routing (`/posts/[slug]`).
- **Search and category filtering** on the journal listing.
- **Reading progress bar** that follows the reader through an article.
- **Active table of contents** that highlights the section currently in view.
- **Mobile reading indicator** showing the current section and reading percentage.
- **Bookmarks** saved in the visitor's browser using `localStorage`.
- **Article sharing** using the Web Share API, with clipboard fallback.
- **Per-article SEO metadata**, including title, description, and Open Graph fields.
- **Responsive layout** for desktop, tablet, and mobile screens.

> This is a public, frontend-focused blog starter. It does not include login, user accounts, a CMS, a database, or a newsletter subscription backend.

## Tech stack

| Technology | Purpose |
| --- | --- |
| [Nuxt 4](https://nuxt.com/) | Application framework, routing, and build tooling |
| [Vue 3](https://vuejs.org/) | Reactive user interface |
| [TypeScript](https://www.typescriptlang.org/) | Typed article content and application code |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [Vite](https://vite.dev/) | Development server and asset bundling |

Tailwind CSS is integrated through `@tailwindcss/vite` in `nuxt.config.ts`.

## Requirements

- **Node.js 20.19.0 or newer** (as specified in `package.json`).
- npm (the examples below use npm).
- An internet connection to load the current remote Unsplash article images.

## Getting started

### 1. Get the source code

Extract the project ZIP, or clone your repository and open the project directory:

```bash
cd fieldnotes-nuxt-blog
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local address printed in your terminal. Nuxt commonly uses:

```text
http://localhost:3000
```

The development server supports hot module replacement, so changes to Vue components and article data appear as you edit.

## Available commands

| Command | Description |
| --- | --- |
| `npm install` | Install project dependencies |
| `npm run dev` | Start the local development server |
| `npm run build` | Create the production build in `.output/` |
| `npm run preview` | Preview the production build locally |

To test the production version locally:

```bash
npm run build
npm run preview
```

## Project structure

```text
fieldnotes-nuxt-blog/
├── app/
│   ├── app.vue
│   ├── assets/
│   │   └── css/
│   │       └── main.css
│   ├── components/
│   │   ├── NewsletterForm.vue
│   │   ├── PostCard.vue
│   │   └── SiteHeader.vue
│   ├── data/
│   │   └── posts.ts
│   ├── layouts/
│   │   └── default.vue
│   └── pages/
│       ├── index.vue
│       └── posts/
│           └── [slug].vue
├── nuxt.config.ts
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

### Key files

- `app/data/posts.ts` — article data, content blocks, and TypeScript types.
- `app/pages/index.vue` — homepage, search, category filter, and featured story.
- `app/pages/posts/[slug].vue` — dynamic article renderer, SEO metadata, reading progress, and heading tracking.
- `app/components/SiteHeader.vue` — shared site navigation.
- `app/components/PostCard.vue` — reusable article preview card.
- `app/components/NewsletterForm.vue` — newsletter form presentation and client-side validation.
- `app/assets/css/main.css` — global styles, typography, and article prose styles.
- `nuxt.config.ts` — Nuxt and Tailwind/Vite configuration.

## Add a blog post

All article content is currently maintained in `app/data/posts.ts`.

### 1. Add a post object

Append a new object to the exported `posts` array. Each post uses the `BlogPost` interface:

```ts
{
  slug: 'a-clear-and-unique-url',
  title: 'A clear and useful article title',
  excerpt: 'A short summary used on the homepage and in metadata.',
  category: 'Engineering',
  date: '2026-12-01',
  dateLabel: 'December 1, 2026',
  readingTime: '5 min read',
  author: 'Meldencio Czarlemagne Corrales',
  role: 'Software architect & builder',
  avatar: 'MCC',
  image: 'https://example.com/cover-image.jpg',
  imageAlt: 'A concise description of the cover image',
  tags: ['Engineering', 'Software'],
  blocks: [
    { type: 'paragraph', text: 'Begin the article with an introductory paragraph.' },
    { type: 'heading', id: 'first-section', text: 'The first section' },
    { type: 'paragraph', text: 'Write the section content here.' },
    { type: 'quote', text: 'A short quotation or highlighted thought.' },
    { type: 'list', items: ['First point', 'Second point', 'Third point'] },
    { type: 'callout', text: 'An important note for the reader.' },
  ],
}
```

Use a unique `slug` for every post. The article will be available at:

```text
/posts/a-clear-and-unique-url
```

### 2. Supported content blocks

The `ArticleBlock` type supports the following block shapes:

| Type | Shape | Purpose |
| --- | --- | --- |
| `paragraph` | `{ type: 'paragraph', text: '...' }` | Standard body text |
| `heading` | `{ type: 'heading', id: 'unique-id', text: '...' }` | Section heading and table-of-contents entry |
| `quote` | `{ type: 'quote', text: '...' }` | Block quotation |
| `list` | `{ type: 'list', items: ['...', '...'] }` | Bulleted list |
| `callout` | `{ type: 'callout', text: '...' }` | Highlighted note |

For every `heading` block, provide a unique, URL-friendly `id`. The heading IDs are used by the table of contents and active-section indicator.

### 3. Mark a featured article

Set `featured: true` on the post you want to display in the homepage feature area. The homepage selects the featured post from the `posts` array.

## Customize the site

| What to change | File |
| --- | --- |
| Site title, description, language, and theme color | `nuxt.config.ts` |
| Brand colors, fonts, and global styles | `app/assets/css/main.css` |
| Navigation and site header | `app/components/SiteHeader.vue` |
| Homepage layout and sections | `app/pages/index.vue` |
| Article layout and reading experience | `app/pages/posts/[slug].vue` |
| Article content and author bylines | `app/data/posts.ts` |
| Footer and shared page shell | `app/layouts/default.vue` |

The current visual direction uses a warm neutral background, forest-green accents, editorial typography, and spacious article layouts. Adjust the CSS variables and utility classes to create another brand direction.

## How the reading indicator works

The article page derives its table of contents from all `heading` content blocks. It tracks scroll and resize events, schedules updates with `requestAnimationFrame`, and updates two pieces of reading state:

- **Reading progress** — the percentage of the article content passed by the reader, displayed in the thin progress bar and mobile reading indicator.
- **Active heading** — the section closest to the reading position, highlighted in the desktop table of contents and shown in the mobile indicator.

The heading IDs must match the IDs in the article content. No additional scrolling library is required.

## Current behavior and production considerations

- **No authentication:** all blog pages are public. There are no login, account, or admin routes.
- **Static article data:** posts are stored in `app/data/posts.ts`. There is no database or browser-based publishing interface.
- **Newsletter:** the form currently provides client-side validation and feedback only. Connect it to a server API or email marketing provider to collect subscriptions.
- **Bookmarks:** saved state is stored in browser `localStorage`, so it is local to that browser and device. It is not synchronized between visitors or devices.
- **Images:** sample article images use remote Unsplash image URLs. For production, review image rights and consider serving optimized local images or using an image CDN.
- **SEO and deployment:** review the site-wide metadata in `nuxt.config.ts` and the article metadata in `app/pages/posts/[slug].vue`. Configure the production domain and canonical URLs for your deployment.
- **Accessibility:** preserve meaningful image alt text, unique heading IDs, and the progress bar's accessible label when customizing the article template.

## Build and deployment

Create a production build:

```bash
npm run build
```

Nuxt generates the production output in `.output/`. Deploy the generated output using a hosting environment compatible with the Nuxt deployment preset you select. For a standard Node.js server deployment, use a supported Node.js hosting platform and follow the [Nuxt deployment documentation](https://nuxt.com/docs/getting-started/deployment).

Preview the generated build before deployment:

```bash
npm run preview
```

## Useful documentation

- [Nuxt documentation](https://nuxt.com/docs)
- [Nuxt deployment](https://nuxt.com/docs/getting-started/deployment)
- [Vue documentation](https://vuejs.org/guide/introduction.html)
- [Tailwind CSS documentation](https://tailwindcss.com/docs)
- [Tailwind CSS with Vite](https://tailwindcss.com/docs/installation/using-vite)

---

**Fieldnotes** — Ideas for thoughtful work.

Created by **Meldencio Czarlemagne Corrales**.
