# Focus Desk 🎯

Focus Desk is a modern, beautiful, and highly interactive project management application built with Next.js 16 and Tailwind CSS v4. It features a robust Kanban board associated with clients and projects, designed to help you stay organized and focused.

![Focus Desk Banner](public/nanobanana-pro.png)

## ✨ Features

- **Kanban Board**: Drag-and-drop tasks between columns using `@dnd-kit`.
- **Client Management**: Organize work by clients with custom generated avatars.
- **Project Organization**: Create multiple projects per client.
- **Task Details**:
  - Priorities (High, Medium, Low) with visual indicators.
  - Due dates with status warnings.
  - Tags for better categorization.
- **Local Persistence**: All data is saved locally using `zustand` persist middleware, so you never lose your progress.
- **Responsive Design**: Fully responsive layout optimized for desktop and tablet usage.
- **Modern UI/UX**: Built with a "Pop" aesthetic using Tailwind CSS v4, featuring micro-interactions and smooth transitions.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Drag & Drop**: [dnd-kit](https://dndkit.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Utilities**: `date-fns`, `clsx`, `tailwind-merge`

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/phoenixlwpapix/focus-desk.git
    cd focus-desk
    ```

2.  **Install dependencies:**

    ```bash
    pnpm install
    ```

3.  **Run the development server:**

    ```bash
    pnpm dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```bash
src/
├── app/                  # Next.js App Router pages
├── components/           # React components
│   ├── client/           # Client-related views
│   ├── kanban/           # Kanban board components (Board, Column, TaskCard)
│   ├── layout/           # Sidebar and main layout wrapper
│   ├── project/          # Project overview components
│   └── ui/               # Reusable UI components (Badge, Modal, etc.)
├── hooks/                # Custom React hooks (useMounted, etc.)
├── lib/                  # Utility functions
├── store/                # Zustand store definition
└── types/                # TypeScript type definitions
```

## 🎨 Customization

### Client Avatar Colors
Focus Desk uses a curated list of premium colors for client avatars to ensure a polished look. You can customize these in `src/store/useStore.ts`.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
