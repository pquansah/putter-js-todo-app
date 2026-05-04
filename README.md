# Puter.js Todo App

A minimal, persistent todo app built with Next.js and Puter.js. Tasks are saved to your Puter account automatically, no backend required.

## Features

- Add, complete, and delete tasks
- Filter by All, Active, or Completed
- Clear all completed tasks at once
- Data persists across page reloads via Puter.js KV store
- Responsive, app-like design

## Tech Stack

- [Next.js](https://nextjs.org) - React framework
- [Puter.js](https://docs.puter.com) - Zero-backend cloud storage
- [Shadcn UI](https://ui.shadcn.com) - Component library
- [Tailwind CSS](https://tailwindcss.com) - Utility-first styling
- [Lucide Icons](https://lucide.dev) - Icon set

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). On your first visit, Puter.js will prompt you to sign in or create a free account. After that, your tasks are saved automatically.

## Puter.js

This app uses [Puter.js](https://docs.puter.com) for zero-backend persistence. Puter.js provides a key-value store, filesystem, authentication, and more, all tied to the user's Puter account, with no server setup or API keys required.

Documentation: https://docs.puter.com

## License

MIT License

Copyright (c) 2025

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
