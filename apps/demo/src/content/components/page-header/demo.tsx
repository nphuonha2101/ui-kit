"use client";

import { DownloadSimpleIcon, UserPlusIcon } from "@phosphor-icons/react";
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

function PageHeaderDemo() {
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
}

function PageHeaderCompactDemo() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
      <PageHeader
        size="compact"
        title="Billing"
        description="Manage your plan, payment method and invoices."
        actions={
          <Button size="sm" variant="secondary">
            Change plan
          </Button>
        }
      />
      <div className="h-36 rounded-card bg-surface/60" aria-hidden />
    </div>
  );
}

export const demo = PageHeaderDemo;
export const examples = {
  "page-header-compact": PageHeaderCompactDemo,
};
