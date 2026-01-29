'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Search, CalendarCheck, BrainCircuit, Bot, MessageCircle } from 'lucide-react';

const navItems = [
  { href: '/', label: 'Find a Tutor', icon: Search },
  { href: '/sessions', label: 'My Sessions', icon: CalendarCheck },
  { href: '/recommendations', label: 'AI Recommendations', icon: BrainCircuit },
  { href: '/homework-helper', label: 'Homework Helper', icon: Bot },
  { href: '/chatbot', label: 'Tutor Chatbot', icon: MessageCircle },
];

export function MainNav({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  const pathname = usePathname();

  return (
    <nav className={cn('flex items-center space-x-4 lg:space-x-6', className)} {...props}>
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            'text-sm font-medium transition-colors hover:text-primary-foreground flex items-center gap-2',
            pathname === item.href ? 'text-primary-foreground' : 'text-muted-foreground'
          )}
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
