'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Layers, Network, ShieldCheck, HelpCircle } from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const navItems = [
  { href: '/osi-model', label: 'OSI Model', icon: Layers },
  { href: '/tcp-ip', label: 'TCP/IP Suite', icon: Network },
  { href: '/error-control', label: 'Error Control', icon: ShieldCheck },
  { href: '/quiz', label: 'Quiz', icon: HelpCircle },
];

export function NavMenu() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <Link href={item.href} legacyBehavior passHref>
            <SidebarMenuButton
              isActive={pathname.startsWith(item.href)}
              tooltip={item.label}
            >
              <item.icon />
              <span>{item.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
