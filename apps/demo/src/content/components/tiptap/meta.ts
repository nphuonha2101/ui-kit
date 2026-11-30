import type { ComponentMeta } from "@/content/types";

export const meta: ComponentMeta = {
  "slug": "tiptap",
  "title": "Tiptap",
  "description": "Rich text editor with a tokenized toolbar, placeholder and live light/dark themes. Optional engine: install @tiptap/* and import from the /tiptap subpath.",
  "category": "Forms",
  "imports": "import { Tiptap } from \"@nphuonha/ui-kit/tiptap\";",
  "examples": [
    {
      "title": "Read-only",
      "description": "Drop the toolbar and set editable to false for a display-only surface that still inherits the active theme.",
      "demoKey": "tiptap-read-only"
    }
  ]
};
