import { Bell, Search } from "lucide-react";
import { ModeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { HeaderUserIconDropdown } from "./shared/headerIconDropdown";

export function Header({ name, email }: { name: string; email: string }) {
  return (
    <header className="flex w-full items-center justify-between border-b px-6 py-4">
      <div className="flex items-center">
        <SidebarTrigger size={"icon"} className="mr-6" />
        <form className="relative">
          <Search className="text-muted-foreground absolute left-2.5 top-2.5 h-4 w-4" />
          <Input type="search" placeholder="Search files..." className="bg-muted w-[300px] pl-8" />
        </form>
      </div>
      <div className="flex items-center gap-4">
        <ModeToggle />
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Notifications</span>
        </Button>
        <HeaderUserIconDropdown name={name} email={email} />
      </div>
    </header>
  );
}
