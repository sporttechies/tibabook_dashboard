# TibaBook Dashboard (Next.js 14, TypeScript): doctors and admins

Runs on its own subdomain, doctor.tibabook.com.

## Local
    cp .env.example .env.local
    npm install
    npm run dev            # http://localhost:3001

The API must allow this origin: add `http://localhost:3001` (and `https://doctor.tibabook.com`) to CORS_ORIGIN.
Create the first admin on the API: `node scripts/create-admin.js "Name" email "password"`.

## Deploy to doctor.tibabook.com
Deploy this folder as its own project (for example a separate Vercel project), set NEXT_PUBLIC_API_URL to your
live API URL, and attach the doctor.tibabook.com domain.

## Who sees what
- Doctor: overview, own appointments, own working hours.
- Admin: everything, plus doctors (add, edit, deactivate, reset password) and clinic details.
