# AuthDesk — JWT Authentication & CRUD

A minimal Next.js app with signup, login, JWT cookie sessions and private CRUD records.

## Stack
- Next.js App Router + TypeScript
- MongoDB
- bcrypt password hashing
- JWT stored in an HttpOnly cookie
- Responsive CSS (no gradients or shadows)

## Setup
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set `MONGODB_URI` to your MongoDB Atlas connection string.
5. Set `JWT_SECRET` to a long random secret (32+ characters).
6. Run `npm run dev` and open http://localhost:3000.

## Deploy to Vercel
Import this GitHub repository, set the root directory to the repository root, and add these environment variables for Production, Preview and Development:
- `MONGODB_URI`
- `JWT_SECRET`

Then deploy. Do not commit real secrets.

## API
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/logout`
- `GET /api/records`
- `POST /api/records`
- `PATCH /api/records/:id`
- `DELETE /api/records/:id`

Every record endpoint is authenticated and scopes queries to the signed-in user.
