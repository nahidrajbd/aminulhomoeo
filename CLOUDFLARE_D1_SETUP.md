# Cloudflare D1 Setup Instructions

I have refactored your local storage system to use **Cloudflare Pages Functions** and **Cloudflare D1 database**. The frontend has been updated to query these backend endpoints (`functions/api/*`).

Follow these steps to set up and deploy your database.

## Prerequisites

1. Ensure you have a [Cloudflare account](https://dash.cloudflare.com/sign-up).
2. Ensure you have `npm` installed.

## Step 1: Install Wrangler

Wrangler is the official Cloudflare CLI tool. Install it as a development dependency:

```bash
npm install -D wrangler
```

## Step 2: Authenticate with Cloudflare

Log in to your Cloudflare account using Wrangler:

```bash
npx wrangler login
```
*(This will open a browser window for you to log in and authorize Wrangler).*

## Step 3: Create the D1 Database

Create a new Cloudflare D1 Database by running:

```bash
npx wrangler d1 create aminulhomoeo-db
```

After running this command, Wrangler will output your database configuration. It will look something like this:
```toml
[[d1_databases]]
binding = "DB" # i.e. available in your Worker on env.DB
database_name = "aminulhomoeo-db"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

## Step 4: Configure `wrangler.toml`

I have created a `wrangler.toml` file in the root folder, but you **MUST update it** with the `database_id` you got from the previous step.

```toml
# d:\Antigravity\aminulhomoeo\wrangler.toml
name = "aminulhomoeo"
compatibility_date = "2024-03-01"
pages_build_output_dir = "dist"

[[d1_databases]]
binding = "DB"
database_name = "aminulhomoeo-db"
database_id = "YOUR_DATABASE_ID_HERE" # <-- REPLACE THIS
```

## Step 5: Initialize the Database Schema

I have created a `schema.sql` file which contains the table structures. Run the following command to create the `patients` and `prescriptions` tables.

**Run for Local Development (Testing):**
```bash
npx wrangler d1 execute aminulhomoeo-db --local --file=./schema.sql
```

**Run for Production:**
```bash
npx wrangler d1 execute aminulhomoeo-db --remote --file=./schema.sql
```

## Step 6: Update your scripts package.json

To test locally with the database, we need to instruct Wrangler to proxy your Vite server. Open your `package.json` file and modify the `scripts` section to:

```json
  "scripts": {
    "dev:ui": "vite",
    "dev": "wrangler pages dev --proxy 5173 -- npm run dev:ui",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
```

Now you can start your app:
```bash
npm run dev
```

Your React app will now securely communicate with your Cloudflare D1 database via the `functions/api/` logic!
