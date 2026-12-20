import type { ComponentSnippets } from "@/content/types";

export const snippets: ComponentSnippets = {
  "preview": `import { DownloadSimpleIcon, UserPlusIcon } from "@phosphor-icons/react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  PageHeader,
} from "@nphuonha/ui-kit";

export function Example() {
  return (
    <PageHeader
      className="mx-auto w-full max-w-3xl"
      breadcrumb={
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Workspace</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Team</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      }
      title="Team members"
      description="Invite teammates, assign roles and control access to every project in this workspace."
      actions={
        <>
          <Button variant="secondary" size="sm" startIcon={DownloadSimpleIcon}>
            Export
          </Button>
          <Button size="sm" startIcon={UserPlusIcon}>
            Invite
          </Button>
        </>
      }
    />
  );
}`,
  "usage": `<PageHeader
  title="Team members"
  description="Invite teammates and manage their access."
  breadcrumb={<Breadcrumb>...</Breadcrumb>}
  actions={<Button size="sm">Invite</Button>}
>
  <Tabs items={tabs} />
</PageHeader>`,
  "examples": {
    "page-header-compact": `import { Button, PageHeader } from "@nphuonha/ui-kit";

export function Example() {
  return (
    <PageHeader
      size="compact"
      title="Billing"
      description="Manage your plan, payment method and invoices."
      actions={<Button size="sm" variant="secondary">Change plan</Button>}
    />
  );
}`
  }
};
