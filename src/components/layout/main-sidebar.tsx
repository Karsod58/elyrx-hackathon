
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Activity,
  Bot,
  GanttChartSquare,
  Gauge,
  MessageSquare,
  HeartPulse,
  Settings,
  LifeBuoy,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Dashboard', icon: Gauge },
  { href: '/communications', label: 'Communications', icon: MessageSquare },
  { href: '/decisions', label: 'Decisions', icon: GanttChartSquare },
  { href: '/metrics', label: 'Metrics', icon: Activity },
  { href: '/care-plan', label: 'Care Plan', icon: HeartPulse },
];

const secondaryNavItems = [
    { href: '/settings', label: 'Settings', icon: Settings },
    { href: '/support', label: 'Support', icon: LifeBuoy },
]

interface MainSidebarProps {
  isMobile?: boolean;
}

export default function MainSidebar({ isMobile = false }: MainSidebarProps) {
  const pathname = usePathname();
  
  const containerClasses = cn(
    'h-full flex-col border-r bg-card text-card-foreground',
    isMobile ? 'flex' : 'hidden md:flex'
  );

  return (
    <div className={cn('w-[240px]', containerClasses)}>
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Bot className="h-6 w-6 text-primary" />
          <span>Elyx Insights</span>
        </Link>
      </div>
      <div className="flex flex-1 flex-col overflow-auto py-2">
        <nav className="grid flex-1 items-start px-4 text-sm font-medium">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                {
                  'bg-muted text-primary': pathname === href,
                }
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
        
        <div className="mt-auto flex-col items-start px-4">
            <hr className="my-4" />
             <nav className="grid items-start text-sm font-medium">
              {secondaryNavItems.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                    {
                      'bg-muted text-primary': pathname === href,
                    }
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              ))}
            </nav>
        </div>
      </div>
    </div>
  );
}
