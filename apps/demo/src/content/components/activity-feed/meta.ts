import type { ComponentMeta } from "@/content/types";

export const meta: ComponentMeta = {
  "slug": "activity-feed",
  "title": "ActivityFeed",
  "description": "A vertical timeline for recent events with icons or avatars, semantic tones, timestamps and optional links.",
  "category": "Data Display",
  "imports": "import { ActivityFeed } from \"@nphuonha/ui-kit\";",
  "extraProps": [
    {
      "name": "items[].title",
      "type": "ReactNode",
      "description": "Main event line. Rendered as a link when items[].href is set."
    },
    {
      "name": "items[].description",
      "type": "ReactNode",
      "description": "Supporting detail under the title."
    },
    {
      "name": "items[].timestamp",
      "type": "ReactNode",
      "description": "Short relative or absolute time shown at the end of the row."
    },
    {
      "name": "items[].dateTime",
      "type": "string",
      "description": "Machine-readable ISO date for the time element."
    },
    {
      "name": "items[].icon",
      "type": "IconComponent",
      "description": "Icon shown in the timeline marker."
    },
    {
      "name": "items[].avatar",
      "type": "ReactNode",
      "description": "Custom marker content, such as an Avatar. Takes precedence over icon."
    },
    {
      "name": "items[].tone",
      "type": "\"neutral\" | \"primary\" | \"success\" | \"warning\" | \"danger\"",
      "description": "Semantic tint for the timeline marker."
    },
    {
      "name": "items[].href",
      "type": "string",
      "description": "Turns the event title into a link."
    }
  ],
  "examples": [
    {
      "title": "Compact without a line",
      "description": "Use size sm and hide the connector when the feed sits inside a dense panel.",
      "demoKey": "activity-feed-compact"
    }
  ]
};
