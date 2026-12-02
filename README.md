# psite — Personal Portfolio

A minimal, data-driven developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**. 

Rather than hardcoding project entries, the application dynamically fetches, filters, and normalizes public repository data directly from the GitHub REST API on the server.

**Live demo:** [psite-kohl.vercel.app](https://psite-kohl.vercel.app/)

---

## Architecture & Key Decisions

- **Server-Side Data Fetching & DTO Mapping:** Repository fetching and filtering run exclusively on the server (`server-only`), stripping unnecessary API payload fields into lightweight Data Transfer Objects (`ProjectInfo`) before crossing the Server/Client component boundary.
- **Caching & Rate-Limit Resilience:** Uses Next.js ISR (`revalidate: 3600`) to cache GitHub API responses and minimize upstream requests, paired with graceful error boundaries and UI fallback alerts.
- **Strict Client Isolation:** Interactive UI state (Embla vertical carousel controls and slide indexing) is isolated inside dedicated `"use client"` leaf components, keeping the main page layout and data layer server-rendered.

## Tech Stack

- **Framework:** Next.js *v16.4.6* (App Router)
- **Language:** TypeScript *v5.0.0*
- **Styling & UI:** Tailwind CSS *v4.3.3*, shadcn/ui (Luma style) *v4.23.1*, Lucide Icons *v1.86.0*
- **Deployment:** Vercel

## Local Setup

### Prerequisites
- [Node.js](https://nodejs.org/en) *v20 or higher* & **npm**

### Setup
1. **Clone the repository**
    ```bash
    git clone https://github.com/aestxz/psite.git
    cd psite
    ```
2. **Install dependencies and start a local server with npm**
    ```bash
    npm install
    npm run dev
    ```
3. **Open your browser** and navigate to `http://localhost:3000`
