"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  BriefcaseBusiness,
  Bug,
  FileText,
  FileUser,
  Home,
  MessageCircle,
  Package,
  Paperclip,
  ShieldCheck,
  Table,
  Table2,
  Tablet,
  TabletSmartphone,
  TerminalSquare,
  Users,
  WandSparkles,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@softsurgery/ui";
import { NavMain } from "./NavMain";
import { useTranslation } from "react-i18next";
import { version } from "../../../package.json";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const { t } = useTranslation("common");

  const navMain = React.useMemo(
    () => [
      {
        title: t("common.sidebar.dashboard", "Dashboard"),
        url: "/dashboard",
        icon: Home,
      },
      {
        title: t("common.sidebar.userManagement", "User Management"),
        url: "#",
        icon: Users,
        items: [
          {
            title: t("common.sidebar.users", "Users"),
            url: "/user-management/users",
            icon: Users,
          },
          {
            title: t("common.sidebar.roles", "Roles"),
            url: "/user-management/roles",
            icon: Package,
          },
          {
            title: t("common.sidebar.permissions", "Permissions"),
            url: "/user-management/permissions",
            icon: WandSparkles,
          },
        ],
      },
      {
        title: t("common.sidebar.systemReports", "System Reports"),
        url: "#",
        icon: TabletSmartphone,
        items: [
          {
            title: t("common.sidebar.feedbacks", "Feedbacks"),
            url: "/system-reports/feedbacks",
            icon: MessageCircle,
          },
          {
            title: t("common.sidebar.bugs", "Bugs"),
            url: "/system-reports/bugs",
            icon: Bug,
          },
          {
            title: t("common.sidebar.devices", "Devices"),
            url: "/system-reports/deviceInfos",
            icon: Tablet,
          },
        ],
      },
      {
        title: t("common.sidebar.contentManagement", "Content Management"),
        url: "#",
        icon: Paperclip,
        items: [
          {
            title: t("common.sidebar.resources", "Resources"),
            url: "/content-management/resources",
            icon: FileUser,
          },
          {
            title: t("common.sidebar.configurations", "Configurations"),
            url: "/content-management/configurations",
            icon: FileText,
          },
          {
            title: t("common.sidebar.referenceTypes", "Reference Types"),
            url: "/content-management/reference-types",
            icon: Table2,
          },
          {
            title: t(
              "common.sidebar.referenceParameters",
              "Reference Parameters",
            ),
            url: "/content-management/reference-parameters",
            icon: Table,
          },
        ],
      },
      {
        title: t("common.sidebar.auditMonitoring", "Audit Monitoring"),
        url: "#",
        icon: ShieldCheck,
        items: [
          {
            title: t("common.sidebar.logger", "Logger"),
            url: "/audit-monitoring/logger",
            icon: FileText,
          },
          {
            title: t("common.sidebar.developerLogger", "Developer Logger"),
            url: "/audit-monitoring/dev-logger",
            icon: TerminalSquare,
          },
        ],
      },
      {
        title: t("common.sidebar.servicesManagement", "Services Management"),
        url: "#",
        icon: ShieldCheck,
        items: [
          {
            title: t("common.sidebar.jobs", "Jobs"),
            url: "/services-management/jobs",
            icon: BriefcaseBusiness,
          },
        ],
      },
    ],
    [t],
  );

  // Transform the navMain data to include isActive state based on current path
  const transformedNavMain = navMain.map((item) => ({
    ...item,
    isActive:
      item.url === "#"
        ? item.items?.some((child) =>
            pathname?.startsWith(child.url as string),
          ) || false
        : pathname?.startsWith(item.url) || false,
  }));

  const { open, toggleSidebar } = useSidebar();

  const hoverToggledRef = React.useRef(false);

  const handleMouseEnter = (
    e: React.MouseEvent<HTMLDivElement, globalThis.MouseEvent>,
  ) => {
    e.stopPropagation();
    if (!open) {
      toggleSidebar();
      hoverToggledRef.current = true;
    }
  };

  const handleMouseLeave = (
    e: React.MouseEvent<HTMLDivElement, globalThis.MouseEvent>,
  ) => {
    e.stopPropagation();
    if (hoverToggledRef.current) {
      toggleSidebar();
      hoverToggledRef.current = false;
    }
  };

  return (
    <Sidebar
      collapsible="icon"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/" className="flex items-center gap-2">
                <div className="flex aspect-square size-8 items-center justify-center">
                  <Image
                    src="/reborn.png"
                    alt="Reborn Logo"
                    width={40}
                    height={40}
                    className="rounded-lg"
                  />
                </div>
                {open && (
                  <div className="flex flex-col gap-0.5 leading-none">
                    <span className="font-bold">Reborn</span>
                    <span className="text-xs text-muted-foreground">
                      {t("common.sidebar.adminPanel", "Admin Panel")}
                    </span>
                  </div>
                )}
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={transformedNavMain} />
      </SidebarContent>
      <SidebarFooter>
        {open ? (
          <p className="px-2 text-xs text-muted-foreground">v{version}</p>
        ) : null}
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
