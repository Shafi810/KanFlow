export const initialTasks = [
  // --- Todo Column ---
  {
    id: crypto.randomUUID(),
    title: "Redesign homepage hero",
    description: "Revamp visual assets, typography hierarchy, and call-to-action alignment for better conversions.",
    priority: "high",
    dueDate: "2026-06-15",
    column: "todo",
    tags: ["Design", "Frontend"]
  },
  {
    id: crypto.randomUUID(),
    title: "Fix mobile navigation bug",
    description: "Resolve vertical overflow clipping and backdrop filter positioning anomalies on iOS viewports.",
    priority: "medium",
    dueDate: "2026-06-18",
    column: "todo",
    tags: ["Bug", "Frontend"]
  },
  {
    id: crypto.randomUUID(),
    title: "Write API documentation",
    description: "Document webhook response payloads, structural route decorators, and rate limit schemas.",
    priority: "low",
    dueDate: "2026-06-25",
    column: "todo",
    tags: ["Docs", "Backend"]
  },

  // --- In Progress Column ---
  {
    id: crypto.randomUUID(),
    title: "Build contact form with EmailJS",
    description: "Wire frontend inputs directly to telemetry pipelines with custom notification feedback hooks.",
    priority: "high",
    dueDate: "2026-06-12",
    column: "inprogress",
    tags: ["Frontend"]
  },
  {
    id: crypto.randomUUID(),
    title: "Optimize image loading speed",
    description: "Incorporate modern responsive formats, source sets, lazy loading attributes, and sharp caching.",
    priority: "medium",
    dueDate: "2026-06-14",
    column: "inprogress",
    tags: ["Performance"]
  },
  {
    id: crypto.randomUUID(),
    title: "Create Figma component library",
    description: "Build foundational atomic tokens, variants, auto-layout variants, and reactive standard badges.",
    priority: "high",
    dueDate: "2026-06-10",
    column: "inprogress",
    tags: ["Design"]
  },

  // --- Done Column ---
  {
    id: crypto.randomUUID(),
    title: "Set up Vite + Tailwind v4",
    description: "Successfully configured the Vite ecosystem utilizing the @tailwindcss/vite compiler engine.",
    priority: "high",
    dueDate: "2026-06-01",
    column: "done",
    tags: ["Setup"]
  },
  {
    id: crypto.randomUUID(),
    title: "Deploy project to Vercel",
    description: "Configured preview environments, environment variables, production pipelines, and branch bindings.",
    priority: "medium",
    dueDate: "2026-06-03",
    column: "done",
    tags: ["DevOps"]
  },
  {
    id: crypto.randomUUID(),
    title: "Write README file",
    description: "Crafted deep onboarding documentation outlining layout scaffolds, directory mapping, and installation states.",
    priority: "low",
    dueDate: "2026-06-04",
    column: "done",
    tags: ["Docs"]
  }
];