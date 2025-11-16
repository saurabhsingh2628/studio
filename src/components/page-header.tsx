'use client';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';

const titles: Record<string, string> = {
  '/osi-model': 'OSI Model Visualizer',
  '/tcp-ip': 'TCP/IP Suite Simulator',
  '/error-control': 'Error Control Mechanisms',
  '/quiz': 'Networking Quiz',
};

export function PageHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
       <SidebarTrigger className="sm:hidden" />
        <h1 className="text-xl font-semibold md:text-2xl">{titles[pathname] ?? 'NetVis Interactive'}</h1>
    </header>
  );
}
