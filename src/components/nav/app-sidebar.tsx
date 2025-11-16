import { GitFork } from 'lucide-react';
import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel
} from '@/components/ui/sidebar';
import { NavMenu } from './nav-menu';

export function AppSidebar() {
  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
            <GitFork className="w-8 h-8 text-primary" />
            <span className="text-lg font-semibold">NetVis</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Modules</SidebarGroupLabel>
          <NavMenu />
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <p className="px-4 text-xs text-muted-foreground">© 2024 NetVis Interactive</p>
      </SidebarFooter>
    </>
  );
}
