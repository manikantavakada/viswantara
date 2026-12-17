# Vishwvantara Exports

Next.js App Router website and admin panel for the Vishvanta export brand. The original HTML previews remain in the project folder as design references.

## Run locally

Use Node.js 22.23 or later and Docker with Compose, or point `DATABASE_URL` at an existing PostgreSQL database.

```sh
cp .env.example .env
docker compose up -d --wait
npm ci
npx prisma migrate deploy
npm run seed
npm run dev
```

Before seeding, set `ADMIN_EMAIL` and a unique `ADMIN_PASSWORD` of at least 12 characters in `.env`. Open [the website](http://localhost:3000/) and [admin login](http://localhost:3000/admin/login). For the local workspace already seeded, use the values in its private `.env`. The seed fills missing records without overwriting existing records or resetting existing admin passwords.

The catalog, product photos, specification rows and compliance graphics are editable immediately. The catalog seed includes the six product categories, the live site’s named varieties, and six individual rice formats. To update a local database created before the catalog expansion, run `npx prisma migrate deploy` and then `npm run seed`. Existing product edits are preserved when their original name or description has been changed. Set `CLOUDINARY_URL` to upload images and MP4 files through **Media library**. Images are resized and converted to WebP on upload. Choose uploaded files from the editors for products, categories, certificates and site content. The **Countries** field is a JSON object mapping region names to country arrays.

Enquiries are stored in PostgreSQL. Set `RESEND_API_KEY` and `MAIL_FROM` using a verified Resend sender to enable email. `ENQUIRY_TO` defaults to the company inbox. Admin shows each enquiry and its notification status. If an email attempt fails, the enquiry stays in the inbox for follow-up.

## Production

Use a Node.js host that supports Next.js server rendering, Server Actions and image optimization. Provision PostgreSQL, set the environment variables through the hosting provider, set `SITE_URL` to the public HTTPS origin, and run:

```sh
npm ci
npx prisma migrate deploy
npm run seed
npm run typecheck
npm run build
npm start
```

Run seeding once with the intended initial account. Remove the bootstrap password from the hosting environment afterwards. When deploying behind a reverse proxy, configure it to overwrite the client IP header before setting `CLIENT_IP_HEADER`. With no trusted header the limiter uses a shared transport bucket and individual email/account buckets. Schedule periodic deletion of expired rows from `Session` and `RateLimit`, and manage PostgreSQL backups through the host.

## Content for approval

- Confirm the grades, pack sizes, minimum orders and shelf life for each export lot. Confirm variety-specific photos, heat and colour figures for Sanam 334 and Byadgi 5531, where the live catalog repeats Teja information.
- Approve the catalog photography sourced from the live website and the illustrative rice-field homepage image.
- Supply full official registration and licence documents. The existing downloads are marks and graphics.
- Review the privacy and terms drafts, the export market list, product descriptions, office map pin and legal company details.
- Set the live sender and media storage credentials before going live.

See [media credits](CREDITS.md) for original sources and optional media prompts.
