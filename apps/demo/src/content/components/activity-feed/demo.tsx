"use client";

import {
  CheckCircleIcon,
  CreditCardIcon,
  UserPlusIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import {
  ActivityFeed,
  Avatar,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  type ActivityFeedItem,
} from "@nphuonha/ui-kit";

const items: ActivityFeedItem[] = [
  {
    id: "invite",
    title: "Mai invited three teammates",
    description: "Product workspace · Editor access",
    timestamp: "2m ago",
    dateTime: "2026-12-14T10:42:00Z",
    icon: UserPlusIcon,
    tone: "primary",
  },
  {
    id: "invoice",
    title: "Invoice paid",
    description: "Acme Studio · $1,240.00",
    timestamp: "1h ago",
    dateTime: "2026-12-14T09:42:00Z",
    icon: CreditCardIcon,
    tone: "success",
    href: "#",
  },
  {
    id: "quota",
    title: "Storage is almost full",
    description: "84% of the workspace quota is in use",
    timestamp: "3h ago",
    dateTime: "2026-12-14T07:42:00Z",
    icon: WarningCircleIcon,
    tone: "warning",
  },
  {
    id: "deploy",
    title: "Thao shipped the analytics dashboard",
    description: "8 checks passed before deploy",
    timestamp: "Yesterday",
    dateTime: "2026-12-13T16:20:00Z",
    avatar: <Avatar alt="Thao Tran" size="sm" fallback="TT" />,
    tone: "neutral",
  },
];

function ActivityFeedDemo() {
  return (
    <Card className="mx-auto w-full max-w-lg">
      <CardHeader>
        <CardTitle>Recent activity</CardTitle>
        <CardDescription>What changed in the workspace this week.</CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        <ActivityFeed items={items} />
      </CardContent>
    </Card>
  );
}

function ActivityFeedCompactDemo() {
  return (
    <div className="mx-auto w-full max-w-md rounded-card bg-card p-5 shadow-[var(--shadow-soft)]">
      <ActivityFeed
        items={items.slice(0, 3)}
        size="sm"
        showLine={false}
        aria-label="Recent events"
      />
    </div>
  );
}

export const demo = ActivityFeedDemo;
export const examples = {
  "activity-feed-compact": ActivityFeedCompactDemo,
};
