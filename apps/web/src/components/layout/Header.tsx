import { cn } from "@softsurgery/lib";
import { SidebarTrigger } from "@softsurgery/ui";
import { ModeToggle } from "../shared/ModeToggle";
import { BreadcrumbCommon, LanguageSwitcher } from "@softsurgery/components";
import { Commander } from "../shared/Commander";
import { UserNav } from "./UserNav";

interface HeaderProps {
  className?: string;
  n?: number;
}

export const Header = ({ className }: HeaderProps) => {
  return (
    <header
      className={cn(
        "flex h-14 items-center gap-2 border-b px-4 lg:h-[60px] lg:px-6 w-full",
        className,
      )}
    >
      <SidebarTrigger />
      <Commander />
      <BreadcrumbCommon />

      <div className="flex justify-center items-center gap-4 ml-auto">
        <LanguageSwitcher />
        <ModeToggle />
        <UserNav />
      </div>
    </header>
  );
};

