# Vivaha — All-in-One Wedding Planning Platform

Vivaha is a full-stack wedding planning marketplace that brings together venues, vendors, and planning tools in one place. Users can browse and book wedding services, track their budget, manage a checklist, and shop for wedding essentials.

## Features

- **Vendor marketplace** across 12+ categories: venues, catering, photography, decorators, jewellery, makeup artists, entertainment, accommodation, vehicles, rentals, and gifts
- **Pre-marriage packages** and event planning tools
- **Wedding calendar** and **checklist** to track planning progress
- **Budget tracker** to manage wedding expenses
- **Shopping cart and checkout** for products (men's and women's wedding wear)
- **Live gold rate** display for jewellery shopping
- **Email OTP verification** for account signup
- **Wishlist** to save favorite vendors and products

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19, React Router, Vite |
| Backend | Node.js, Express 5 |
| Database | PostgreSQL |
| Email | Nodemailer (SMTP) |
| Icons | Lucide React |

## Project structure

```
pelli-main/
├── src/                    # Frontend (React)
│   ├── pages/               # Route-level pages (Venues, Catering, Cart, etc.)
│   ├── components/          # Reusable UI components
│   │   ├── layout/           # Navbar, Footer
│   │   └── ui/                # ProductCard, ServicePage
│   ├── context/              # Auth, Cart, Wishlist, Theme providers
│   └── data/                 # Static product/vendor data
├── server/                  # Backend (Express)
│   ├── routes/               # API route definitions
│   ├── controllers/          # Request handlers
│   ├── models/               # Database models
│   ├── middleware/           # Error handling, validation
│   ├── schemas/              # SQL schema
│   └── seed/                 # Database seed scripts
└── public/images/           # Static assets
```

## Getting started

### Prerequisites

- Node.js 18+
- PostgreSQL installed and running

### Setup

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the project root (copy from `.env.example`) and fill in your own values — **never commit real credentials**:
   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=vivaha
   DB_USER=postgres
   DB_PASSWORD=your_db_password

   PORT=3001
   NODE_ENV=development

   SMTP_SERVER=smtp.gmail.com
   SMTP_PORT_TLS=587
   SMTP_USERNAME=your_email@gmail.com
   SMTP_PASSWORD=your_gmail_app_password
   ```
   For Gmail, use an [App Password](https://myaccount.google.com/apppasswords), not your regular account password.

3. Set up the database tables:
   ```bash
   npm run setup-db
   ```

4. (Optional) Seed sample data:
   ```bash
   npm run seed
   ```

5. Start the backend server:
   ```bash
   npm run server
   ```

6. In a separate terminal, start the frontend:
   ```bash
   npm run dev
   ```

7. Open the app at `http://localhost:5173` (or the port Vite prints).

### Build for production

```bash
npm run build
npm run preview
```

## Known limitations / roadmap

- **Authentication is currently client-side only** — passwords are stored in the browser, not verified against the server. This needs to move to server-side JWT-based auth with hashed passwords before any real deployment.
- **Admin endpoints (`/api/users/admin`, `/api/orders/admin`) are not access-restricted** — add an admin-auth check before going live.
- **Order lookup by email (`/api/orders/:email`) has no ownership check** — should be restricted to the logged-in user or an admin.
- **OTP endpoints have no rate limiting** — add request throttling to prevent brute-force attempts.
- Product/vendor data currently lives in static frontend files (`src/data/`); moving this to the database would allow content updates without a redeploy.
- Product images in `public/images/products/` are large (600–900KB each) and should be compressed/converted to WebP for faster load times.

## License

Private project — not licensed for public use.
