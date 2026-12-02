# Deploying the EcoTrack website (Vercel)

This repository is the website. Its root contains `package.json`, so on Vercel
the **Root Directory stays empty**.

## 0. Before you push
1. Copy these files over your local copy, **except** `node_modules`, `.next` and `.env.local`.
2. Run `git status`. You must NOT see `.env.local`, `.next` or `node_modules`.

## 1. Deploy the backend first
You need its address (for example `https://ecotrack-api.onrender.com`).
Open `<that address>/api/health` and check it says `"database":"Connected"`.

## 2. Vercel
Add New, then Project, then import this repository.

| Setting | Value |
|---|---|
| Framework | Next.js (detected automatically) |
| Root Directory | (leave empty) |
| Environment variable | `NEXT_PUBLIC_API_URL` = your backend address, starting `https://`, no slash at the end |

Press Deploy. If you forget the variable, the build stops with a message
telling you exactly what to add.

`NEXT_PUBLIC_API_URL` is read when the site is **built**. If you ever change it,
open Deployments, then Redeploy.

## 3. Tell the backend about your website
Copy your production address (for example `https://ecotrack-abcd.vercel.app`) into
`CLIENT_ORIGIN` on Render, exactly as shown, then wait for Render to redeploy.

## 4. Check
Open `<your vercel address>/admin/login`, sign in, and look for the green **Live**
badge at the top right.

If it says *Reconnecting*, the cause is almost always `CLIENT_ORIGIN` (wrong
address, http instead of https, or a Vercel preview address instead of the
production one) or a sleeping free backend.
