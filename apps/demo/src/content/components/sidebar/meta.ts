import type { ComponentMeta } from "@/content/types";

export const meta: ComponentMeta = {
  "slug": "sidebar",
  "title": "Sidebar",
  "description": "A collapsible dashboard sidebar with grouped navigation, nested submenus, badges, brand and footer slots. Use MobileNav with the same items for small screens.",
  "category": "Navigation",
  "imports": "import { Sidebar } from \"@nphuonha/ui-kit\";",
  "extraProps": [
    {
      "name": "groups[].label",
      "type": "ReactNode",
      "description": "Group heading. Hidden while the sidebar is collapsed."
    },
    {
      "name": "groups[].items[].icon",
      "type": "IconComponent",
      "description": "Leading item icon."
    },
    {
      "name": "groups[].items[].activeIcon",
      "type": "IconComponent",
      "description": "Icon swapped in for the active item."
    },
    {
      "name": "groups[].items[].href",
      "type": "string",
      "description": "Renders the item as a link instead of a button."
    },
    {
      "name": "groups[].items[].badge",
      "type": "ReactNode",
      "description": "Trailing count or short status. Collapses to a dot in the rail."
    },
    {
      "name": "groups[].items[].children",
      "type": "SidebarItem[]",
      "description": "Nested items. Parents expand inline and open a multi-level flyout in the collapsed rail. Parents with children are not selectable; their href is ignored."
    },
    {
      "name": "groups[].items[].disabled",
      "type": "boolean",
      "description": "Disables the item without removing it."
    }
  ],
  "examples": [
    {
      "title": "Collapsed rail",
      "description": "Start in the icon rail and provide compact brand and footer slots. Parents open a multi-level flyout, so nested navigation still works at 76px.",
      "demoKey": "sidebar-collapsed"
    }
  ]
};
