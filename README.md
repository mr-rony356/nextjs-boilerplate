# Next.js 15 Boilerplate

A modern, production-ready Next.js boilerplate with the latest technologies and best practices.

## 🚀 Tech Stack

### Core Framework & Styling
- **Next.js 15** (App Router) - Server Actions, Partial Prerendering (PPR), and new caching defaults
- **Tailwind CSS v4** - High-performance engine with CSS-first configuration (`@theme`)
- **Shadcn/UI** - Beautiful, accessible components with CLI and Registry features
- **Lucide React** - Modern icon library

### Database & Validation
- **Drizzle ORM** - Type-safe SQL ORM with `drizzle-kit` for migrations
- **Neon Postgres** - Serverless Postgres with database branching
- **Zod** - TypeScript-first schema validation with `z.infer` for type generation

### Authentication
- **Auth.js v5 (Beta)** - Next-generation authentication with universal `auth()` function and Drizzle Adapter

## 📦 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun
- A Neon Postgres database (get one free at [neon.tech](https://neon.tech))

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd nextjs-boilerplate
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Update `.env.local` with your configuration:
```env
# Database
DATABASE_URL="postgresql://user:password@host:5432/database?sslmode=require"

# Auth.js
AUTH_SECRET="your-secret-key-here"
AUTH_URL="http://localhost:3000"

# Generate AUTH_SECRET with: openssl rand -base64 32
```

5. Run database migrations:
```bash
npm run db:push
# or for migrations
npm run db:generate
npm run db:migrate
```

6. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app.

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Drizzle migrations
- `npm run db:migrate` - Run database migrations
- `npm run db:push` - Push schema changes to database
- `npm run db:studio` - Open Drizzle Studio

## 📁 Project Structure

```
nextjs-boilerplate/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   └── auth/         # Auth.js routes
│   ├── layout.tsx         # Root layout
│   └── page.tsx          # Home page
├── components/            # React components
│   └── ui/               # Shadcn/UI components
├── db/                    # Database configuration
│   ├── index.ts          # Database connection
│   └── schema.ts          # Drizzle schema
├── lib/                   # Utility functions
│   └── utils.ts          # Helper functions
├── auth.ts                # Auth.js configuration
├── auth.config.ts         # Auth.js config
├── middleware.ts          # Next.js middleware
└── drizzle.config.ts      # Drizzle configuration
```

## 🔧 Configuration

### Adding Shadcn/UI Components

```bash
npx shadcn@latest add button
npx shadcn@latest add card
# etc.
```

### Setting up OAuth Providers

Edit `auth.config.ts` and `auth.ts` to add OAuth providers:

```typescript
import Google from "next-auth/providers/google";

export const authConfig = {
  // ... existing config
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
};
```

### Database Schema

Edit `db/schema.ts` to define your database schema. Use Zod schemas for validation:

```typescript
export const posts = pgTable("post", {
  id: text("id").primaryKey().$defaultFn(() => createId()),
  title: text("title").notNull(),
  content: text("content"),
  userId: text("userId").references(() => users.id),
});

export const postSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  content: z.string().optional(),
  userId: z.string(),
});

export type Post = z.infer<typeof postSchema>;
```

## 🎨 Styling

This project uses Tailwind CSS v4 with the new CSS-first configuration. Customize your theme in `app/globals.css`:

```css
@theme inline {
  --color-primary: #your-color;
  --font-sans: var(--font-geist-sans);
}
```

## 🔐 Authentication

Auth.js v5 is configured with the Drizzle adapter. Use the `auth()` function in Server Components and Server Actions:

```typescript
import { auth } from "@/auth";

export default async function Page() {
  const session = await auth();
  
  if (!session) {
    return <div>Not authenticated</div>;
  }
  
  return <div>Welcome, {session.user.name}!</div>;
}
```

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [Shadcn/UI](https://ui.shadcn.com)
- [Drizzle ORM](https://orm.drizzle.team)
- [Neon Postgres](https://neon.tech/docs)
- [Auth.js v5](https://authjs.dev)
- [Zod](https://zod.dev)

## 📝 License

MIT
