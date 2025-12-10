# DSE Blog API - Backend Application Development Using Node.js

Minimal blog backend API using Node.js, Express, and MySQL2 with raw SQL queries.

Quick start

1. Create a `.env` file in the project root with values:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=dse_blog
PORT=3000
JWT_SECRET=your_jwt_secret
```

2. Install dependencies:

```powershell
npm install
```

3. Create the database and tables:

```powershell
# using mysql client
mysql -u root -p < schema.sql
```

4. Run the server:

```powershell
npm run dev
```

API overview (high-level)

- `POST /api/auth/register` - register user (reader role)
- `POST /api/auth/login` - login → returns JWT
- `POST /api/users/author` - admin only: create author
- `GET /api/public/posts` - public: list published posts (filter by `category`, `tag`, `author`)
- `GET /api/public/posts/slug/:slug` - public: fetch published post by slug
- Authenticated endpoints for posts, categories, tags follow RBAC rules:
  - Admin: full CRUD on posts, categories, tags, users
  - Author: manage own posts
  - Reader: view published content only

Database

- See `schema.sql` for full schema and a demo admin user (email `admin@example.com`, password `admin123`).

Notes

- All DB access uses raw SQL via `mysql2/promise`.
- This project is a minimal assessment implementation; extend validation, sanitization, and production hardening as needed.
