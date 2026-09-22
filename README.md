# EthioPrep — Ethiopian National Exam (EUEE) Preparation Platform

[![Next.js](https://img.shields.io/badge/Next.js-14_App_Router-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.22-2d3748?logo=prisma)](https://www.prisma.io/)
[![Recharts](https://img.shields.io/badge/Recharts-2.12-22c55e)](https://recharts.org/)

**EthioPrep** is a full-stack web platform built for Ethiopian secondary school students preparing for the **Ethiopian University Entrance Examination (EUEE)**. It allows students to practice authentic past national examination questions by subject and topic, receive immediate step-by-step solutions, track their performance on a personalized analytics dashboard, and receive data-driven adaptive question recommendations tailored to their demonstrated weak areas.

---

## 🌟 Key Features

1. **Authentic EUEE Question Bank (100+ Items)**:
   - Covers core national exam subjects: **Physics**, **Mathematics**, **English**, and **Chemistry**.
   - Questions from actual past national papers (2019–2023) with difficulty tags and syllabus topic associations.

2. **Interactive Timed Quiz Engine**:
   - Clean, focused examination card with per-question timer and pacing alerts.
   - Immediate feedback mechanism: reveals correct vs selected option and detailed step-by-step explanations.
   - Crash recovery support: active quiz states are backed up to local storage to prevent progress loss.

3. **Personal Analytics Dashboard (Recharts)**:
   - Horizontal bar chart tracking subject-by-subject accuracy with performance thresholds (Green &gt;70%, Amber 50-70%, Red &lt;50%).
   - Daily practice streak counter with momentum indicators.
   - Critical weak areas alert list with direct 1-click focus quiz triggers.

4. **4-Rule Adaptive Recommendation Engine**:
   - Rule 1: **Untouched subjects** (promotes balanced curriculum coverage).
   - Rule 2: **Critically weak subjects** (&lt;40% accuracy) for immediate score turnaround.
   - Rule 3: **Developing subjects** (40–65% accuracy) for high-yield mastery.
   - Rule 4: **Least recently practiced** subjects for retention and spaced repetition.

5. **Teacher & Administrator Question Suite**:
   - Role-protected management portal (`/admin`) for teachers and school administrators.
   - Filterable questions repository with search, subject, topic, and difficulty filters.
   - Question editor and creation form with **Cloudinary image CDN integration** for visual diagrams and circuit schematics.
   - Soft-delete capability to preserve historical attempt analytics.

6. **Authentication & Stream Personalization**:
   - Role-based authorization: **Student**, **Teacher**, **Admin**.
   - Stream filtering: **Natural Science** vs **Social Science** tailored subjects.

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        BROWSER CLIENT                           │
│   ┌──────────────┐   ┌──────────────┐   ┌──────────────────┐  │
│   │  Student UI  │   │  Admin Panel │   │  Auth Pages      │  │
│   │  (Quiz, Dash)│   │  (Manager)   │   │  (Sign In / Up)  │  │
│   └──────┬───────┘   └──────┬───────┘   └────────┬─────────┘  │
└──────────┼──────────────────┼────────────────────┼────────────┘
           │  HTTP / RSC      │  Server Actions     │ NextAuth
           ▼                  ▼                     ▼
┌─────────────────────────────────────────────────────────────────┐
│               NEXT.JS 14 APP ROUTER (Server Layer)              │
│                                                                 │
│  ┌───────────────┐  ┌────────────────┐  ┌──────────────────┐  │
│  │ React Server  │  │  Server Actions │  │  API Routes      │  │
│  │ Components    │  │  (mutations)    │  │  /api/v1/*       │  │
│  └───────┬───────┘  └────────┬────────┘  └────────┬─────────┘  │
└──────────┼───────────────────┼────────────────────┼────────────┘
           │                   │                     │
           └───────────────────┴─────────────────────┘
                               │
           ┌───────────────────▼───────────────────┐
           │          SERVICE LAYER                 │
           │  QuestionService │ ProgressService     │
           │  Recommendation  │ UploadService       │
           └───────────────────┬───────────────────┘
                               │  Prisma ORM
           ┌───────────────────▼───────────────────┐
           │        PostgreSQL / SQLite Database   │
           │  users │ subjects │ topics            │
           │  questions │ attempts                 │
           └───────────────────────────────────────┘
```

---

## 🚀 Quick Start & Local Development

### 1. Prerequisites
- Node.js 18+ or 20+
- npm 9+ or 10+

### 2. Clone & Install
```bash
git clone https://github.com/your-username/ethioprep.git
cd ethioprep
npm install
```

### 3. Database Initialization
```bash
# Push schema to local SQLite database
npx prisma db push

# Seed 100+ authentic EUEE questions, topics and demo accounts
npm run db:seed
```

### 4. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Pre-Seeded Test Credentials

To facilitate rapid evaluation without manual account registration, EthioPrep comes pre-seeded with ready-to-test accounts:

| Role | Email | Password | Details |
| :--- | :--- | :--- | :--- |
| **Student** | `dawit@ethioprep.com` | `Password123!` | Pre-populated with 25 attempts, streak data and analytics |
| **Teacher / Admin** | `tigist@ethioprep.com` | `Admin123!` | Access to `/admin` portal for question management |

---

## 🧪 Automated Testing

EthioPrep includes targeted unit test suites for its algorithmic components:

```bash
# Run recommendation engine test suite
node tests/recommendation.test.js

# Run scoring and streak calculation tests
node tests/scoring.test.js
```

---

## 🚢 Deployment Configuration

- **Hosting**: [Vercel](https://vercel.com) (zero-configuration edge deployment)
- **Database**: [Supabase PostgreSQL](https://supabase.com) (set `DATABASE_URL` in environment variables)
- **Media CDN**: [Cloudinary](https://cloudinary.com) (set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`)

---

## 📄 License
EthioPrep is open-source software built for educational empowerment in Ethiopia.
