# PixelMart Client (`PixelMart-client`)

Next.js 15 (App Router) + TypeScript + Tailwind CSS frontend for the **PixelMart** digital assets marketplace.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Folder Structure
```text
client/
├── app/          # Next.js App Router pages (public, auth, checkout, role dashboards)
├── components/   # Reusable UI, layout, and marketplace components
├── hooks/        # AuthProvider/useAuth & CartProvider/useCart
├── services/     # Centralized API client & typed service modules
├── types/        # Shared TypeScript interfaces
├── utils/        # Formatting & class-name helpers
├── public/       # Static assets
├── .env.local    # Local environment variables (gitignored)
├── .env.example  # Production environment template
└── package.json
```

## Required Environment Variables

| Variable | Description | Example |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `https://pixelmart-server.onrender.com/api` |
| `NEXT_PUBLIC_APP_NAME` | Application display name | `PixelMart` |

## Setup & Running Locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env.local` (or copy from `.env.example`):
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   NEXT_PUBLIC_APP_NAME=PixelMart
   ```
3. Start development server:
   ```bash
   npm run dev
   ```
4. Build & start for production:
   ```bash
   npm run build
   npm start
   ```

## Deployment (Vercel)
1. Push this folder as an independent GitHub repository (`PixelMart-client`):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: PixelMart Client"
   git branch -M main
   git remote add origin https://github.com/<your-username>/PixelMart-client.git
   git push -u origin main
   ```
2. Import `PixelMart-client` into **Vercel**.
3. Add `NEXT_PUBLIC_API_URL` pointing to your deployed `PixelMart-server` URL (ending in `/api`).
4. Deploy!
