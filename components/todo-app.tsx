"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { getPuter, TODOS_KEY } from "@/lib/puter";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

type Filter = "all" | "active" | "completed";

// ---------------------------------------------------------------------------
// TodoApp
// ---------------------------------------------------------------------------

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  // "loading" covers both the initial Puter.js auth check and the KV fetch
  const [loading, setLoading] = useState(true);
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  // Track which item is being hovered so we can show its delete button
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // -------------------------------------------------------------------------
  // Load todos from Puter KV on mount
  // -------------------------------------------------------------------------
  useEffect(() => {
    (async () => {
      const puter = await getPuter();
      const raw = await puter.kv.get(TODOS_KEY);
      if (raw) {
        try {
          setTodos(JSON.parse(raw as string));
        } catch {
          // Corrupt data – start fresh
          setTodos([]);
        }
      }
      setLoading(false);
    })();
  }, []);

  // -------------------------------------------------------------------------
  // Persist helpers
  // -------------------------------------------------------------------------

  // Saves the given todos array to Puter KV and updates local state atomically
  async function persist(updated: Todo[]) {
    setTodos(updated);
    const puter = await getPuter();
    await puter.kv.set(TODOS_KEY, JSON.stringify(updated));
  }

  // -------------------------------------------------------------------------
  // CRUD operations
  // -------------------------------------------------------------------------

  async function addTodo() {
    const text = inputValue.trim();
    if (!text) return;
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    await persist([newTodo, ...todos]);
    setInputValue("");
    inputRef.current?.focus();
  }

  async function toggleTodo(id: string) {
    await persist(
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  async function deleteTodo(id: string) {
    await persist(todos.filter((t) => t.id !== id));
  }

  async function clearCompleted() {
    await persist(todos.filter((t) => !t.completed));
  }

  // -------------------------------------------------------------------------
  // Derived values
  // -------------------------------------------------------------------------

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------

  return (
    // Full-height centered shell with a soft gradient background
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 flex flex-col items-center justify-start pt-16 pb-12 px-4">
      {/* Card */}
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-slate-200/80 dark:shadow-slate-950/60 overflow-hidden">

        {/* Header */}
        <div className="px-6 pt-6 pb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            My Tasks
          </h1>
          <p className="mt-0.5 text-sm text-slate-400 dark:text-slate-500">
            {loading
              ? "Loading…"
              : `${activeCount} task${activeCount !== 1 ? "s" : ""} remaining`}
          </p>
        </div>

        <Separator />

        {/* Input row */}
        <div className="flex items-center gap-2 px-6 py-4">
          <Input
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="Add a new task…"
            className="flex-1 h-9 text-sm bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus-visible:ring-slate-300 dark:focus-visible:ring-slate-600"
            disabled={loading}
          />
          <Button
            onClick={addTodo}
            disabled={loading || !inputValue.trim()}
            size="icon"
            className="h-9 w-9 shrink-0"
            aria-label="Add task"
          >
            <Plus className="size-4" />
          </Button>
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-1 px-6 pb-3">
          {(["all", "active", "completed"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={[
                "px-3 py-1 rounded-full text-xs font-medium capitalize transition-colors",
                filter === f
                  ? "bg-slate-900 text-white dark:bg-slate-50 dark:text-slate-900"
                  : "text-slate-500 hover:text-slate-700 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800",
              ].join(" ")}
            >
              {f}
            </button>
          ))}
        </div>

        <Separator />

        {/* Todo list */}
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {loading ? (
            // Skeleton placeholders while loading
            [1, 2, 3].map((i) => (
              <li
                key={i}
                className="flex items-center gap-3 px-6 py-4 animate-pulse"
              >
                <div className="size-4 rounded-[4px] bg-slate-200 dark:bg-slate-700" />
                <div
                  className="h-3 rounded-full bg-slate-200 dark:bg-slate-700"
                  style={{ width: `${40 + i * 15}%` }}
                />
              </li>
            ))
          ) : filtered.length === 0 ? (
            <li className="px-6 py-10 text-center text-sm text-slate-400 dark:text-slate-500">
              {filter === "completed"
                ? "No completed tasks yet."
                : filter === "active"
                ? "All caught up!"
                : "Add your first task above."}
            </li>
          ) : (
            filtered.map((todo) => (
              <li
                key={todo.id}
                onMouseEnter={() => setHoveredId(todo.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group flex items-center gap-3 px-6 py-3.5 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                {/* Checkbox */}
                <Checkbox
                  checked={todo.completed}
                  onCheckedChange={() => toggleTodo(todo.id)}
                  aria-label={`Mark "${todo.text}" as ${todo.completed ? "incomplete" : "complete"}`}
                  className="shrink-0"
                />

                {/* Task text */}
                <span
                  className={[
                    "flex-1 text-sm leading-snug select-none cursor-pointer",
                    todo.completed
                      ? "line-through text-slate-400 dark:text-slate-500"
                      : "text-slate-700 dark:text-slate-200",
                  ].join(" ")}
                  onClick={() => toggleTodo(todo.id)}
                >
                  {todo.text}
                </span>

                {/* Delete button — visible on hover */}
                <button
                  onClick={() => deleteTodo(todo.id)}
                  aria-label={`Delete "${todo.text}"`}
                  className={[
                    "shrink-0 p-1 rounded-md text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-all",
                    hoveredId === todo.id ? "opacity-100" : "opacity-0",
                  ].join(" ")}
                >
                  <Trash2 className="size-3.5" />
                </button>
              </li>
            ))
          )}
        </ul>

        {/* Footer */}
        {!loading && todos.length > 0 && (
          <>
            <Separator />
            <div className="flex items-center justify-between px-6 py-3">
              <span className="text-xs text-slate-400 dark:text-slate-500">
                {activeCount} item{activeCount !== 1 ? "s" : ""} left
              </span>
              {completedCount > 0 && (
                <button
                  onClick={clearCompleted}
                  className="text-xs text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                >
                  Clear completed
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {/* Puter.js attribution (required by Puter's terms) */}
      <p className="mt-8 text-xs text-slate-400 dark:text-slate-600">
        Powered by{" "}
        <a
          href="https://developer.puter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-slate-600 dark:hover:text-slate-400 transition-colors"
        >
          Puter
        </a>
      </p>
    </div>
  );
}
