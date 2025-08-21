# Automated Evaluation System

This project is a full-stack web application for **automating the process of giving and evaluating technical tasks to job applicants**.  
It is built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Material UI (MUI)**.

---

## 🚀 Features

-   **Applicant Portal**  
    Applicants can log in, read instructions, complete tasks, and submit their answers.
-   **Admin Dashboard**  
    Admins can create tasks, manage applicants, and evaluate submissions.
-   **Session Management**  
    Applicants receive time-limited sessions with expiration control.
-   **Clipboard Utility**  
    Copy-to-clipboard support for sharing task information.
-   **Timer Component**  
    Countdown timer based on session expiration (`expiresAt`).

---

## 🛠️ Tech Stack

-   **Framework**: [Next.js 15](https://nextjs.org/)
-   **Language**: TypeScript
-   **UI**: Tailwind CSS + Material UI (MUI)
-   **State & Logic**: React Hooks
-   **API Routes**: Next.js App Router

---

## ⚙️ Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/Alf-Anas/automated-evaluation-system.git
cd automated-evaluation-system
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment variables

Copy `.env.example` to `.env.local` and update the values as needed:

```bash
cp .env.example .env.local
```

### 4. Run the development server

```bash
npm run dev
# or
yarn dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Build & Deployment

To build the project for production:

```bash
npm run build
npm run start
```

---

```

```
