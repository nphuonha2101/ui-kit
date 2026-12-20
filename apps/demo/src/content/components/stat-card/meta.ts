import type { ComponentMeta } from "@/content/types";

export const meta: ComponentMeta = {
  "slug": "stat-card",
  "title": "StatCard",
  "description": "A dashboard KPI card with a label, value, trend pill, icon tone and a slot for a sparkline or custom visual.",
  "category": "Data Display",
  "imports": "import { StatCard } from \"@nphuonha/ui-kit\";",
  "extraProps": [
    {
      "name": "trend.value",
      "type": "ReactNode",
      "description": "Formatted change, for example \"12.4%\" or \"$1,240\"."
    },
    {
      "name": "trend.label",
      "type": "ReactNode",
      "description": "Supporting context, for example \"vs last month\"."
    },
    {
      "name": "trend.direction",
      "type": "\"up\" | \"down\" | \"flat\"",
      "description": "Arrow direction. Inferred from the sign when trend.value is a number; flat for formatted strings."
    },
    {
      "name": "trend.intent",
      "type": "\"positive\" | \"negative\" | \"neutral\"",
      "description": "Whether the change is good or bad. Defaults from direction, so a falling churn rate can opt into positive while the arrow points down."
    }
  ],
  "examples": [
    {
      "title": "With a visual",
      "description": "Pass a sparkline, mini bars or a Meter through visual. The slot pushes to the bottom of the card so a grid keeps its rhythm.",
      "demoKey": "stat-card-visual"
    }
  ]
};
