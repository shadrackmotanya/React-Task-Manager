# ⚡ FocusFlow // Neo-Minimalist React Task Manager

FocusFlow is a high-fidelity React Task Manager built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, **TypeScript**, and **Lucide React** icons. It features a premium, clean Neo-Minimalist aesthetic with responsive dark-mode styling, micro-animations, and persistent local storage.

---

## 🚀 Key Features

*   **Create/Add Tasks**: Add tasks using an input form with real-time text validation.
*   **Toggle Completion Status**: Simple custom checkboxes with visual strike-through animations on completion.
*   **Delete Tasks**: Instantly remove tasks from your checklist.
*   **Dynamic Filtering**: Categorize your tasks seamlessly with **All**, **Pending**, and **Completed** filter buttons.
*   **Progress Dashboard**: Displays a progress indicator showing the number and percentage of tasks completed.
*   **Persistence**: Automatically saves and loads your checklist to/from `localStorage` using a hydration-safe `useEffect` mount.
*   **Aesthetics & Polish**: Designed using modern Neo-Minimalism principles (thick outlines, flat colors, subtle translations, and hover shadows).

---

## 🛠️ Tech Stack & Architecture

*   **Framework**: Next.js 16 (App Router)
*   **Library**: React 19 (Functional Components & Hooks)
*   **Language**: TypeScript (Type-safe models)
*   **Styling**: Tailwind CSS v4 & custom HSL CSS variables
*   **Icons**: Lucide React

```text
src/
├── app/
│   ├── favicon.ico
│   ├── globals.css         # Custom HSL design tokens & Neo-Minimalist utility classes
│   ├── layout.tsx          # Main application page layout
│   └── page.tsx            # App wrapper
├── components/
│   ├── TaskForm.tsx        # Add-task input component with error validations
│   ├── TaskItem.tsx        # Interactive task card component (Checkbox & Delete buttons)
│   ├── TaskList.tsx        # Task filter buttons and statistics dashboard
│   └── TaskManager.tsx     # Central state hub (useState & useEffect localStorage persistence)
└── types/
    └── index.ts            # Type definitions for the Task interface
```

---

## 📦 Getting Started

### 1. Installation
Clone the repository and install all required dependencies:
```bash
npm install
```

### 2. Run the Development Server
Launch the local server:
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser to view the application.

### 3. Build for Production
Verify typescript compilation, check types, and build the optimized production assets:
```bash
npm run build
```

---

## 🐙 Pushing to GitHub

Follow these steps to upload this project to your GitHub account:

### Step 1: Initialize Git (If not already initialized)
In the project root folder (`react-task-manager`), run:
```bash
git init
```

### Step 2: Add Files & Commit
Stage all files (excluding ignored files like `node_modules` and `.next`) and make an initial commit:
```bash
git add .
git commit -m "Initial commit: Complete React Task Manager with Neo-Minimalist UI"
```

### Step 3: Link to a New GitHub Repository
1. Go to your GitHub account and create a new repository (do not initialize it with a README, `.gitignore`, or license).
2. Copy the remote repository URL.
3. Link your local project to your GitHub repository and set the branch to `main`:
```bash
git remote add origin <PASTE_YOUR_GITHUB_REPO_URL_HERE>
git branch -M main
```

### Step 4: Push the Code
Upload your files to GitHub:
```bash
git push -u origin main
```

---

## 🌐 Deploying to Vercel (Go Live)

The easiest way to make this app public is using **Vercel**:
1. Log in to [Vercel](https://vercel.com/) using your GitHub account.
2. Click **Add New** > **Project**.
3. Select your repository from the imported list.
4. Click **Deploy**. Vercel will build and host your app live on a secure HTTPS domain!
