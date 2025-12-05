'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

interface NavigationItem {
  label: string;
  href: string;
  children?: {
    label: string;
    href: string;
    description?: string;
  }[];
}

const navigation: NavigationItem[] = [
  {
    label: '홈',
    href: '/',
  },
  {
    label: '서비스',
    href: '/services',
    children: [
      {
        label: '정기점검',
        href: '/services/regular',
        description: '정기적인 소방시설 점검',
      },
      {
        label: '수시점검',
        href: '/services/occasional',
        description: '필요시 즉시 점검',
      },
      {
        label: '종합정밀점검',
        href: '/services/comprehensive',
        description: '전문적인 종합 점검',
      },
      {
        label: '작동기능점검',
        href: '/services/functional',
        description: '소방시설 작동 확인',
      },
    ],
  },
  {
    label: '회사소개',
    href: '/about',
  },
  {
    label: '고객후기',
    href: '/testimonials',
  },
  {
    label: '문의하기',
    href: '/contact',
  },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-all duration-300',
        isScrolled && 'shadow-md'
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-red-600">
              <Flame className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">
              Fire Guard
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() =>
                  item.children && setActiveDropdown(item.label)
                }
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.children ? (
                  <>
                    <button
                      className={cn(
                        'flex items-center space-x-1 px-4 py-2 text-sm font-medium transition-colors hover:text-primary rounded-md',
                        isActive(item.href)
                          ? 'text-primary bg-primary/10'
                          : 'text-muted-foreground'
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="h-4 w-4" />
                    </button>

                    {/* Dropdown Menu */}
                    {activeDropdown === item.label && (
                      <div className="absolute left-0 top-full mt-2 w-64 rounded-lg border bg-popover p-2 shadow-lg">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={cn(
                              'block rounded-md px-4 py-3 transition-colors hover:bg-accent',
                              isActive(child.href) && 'bg-accent'
                            )}
                          >
                            <div className="text-sm font-medium">
                              {child.label}
                            </div>
                            {child.description && (
                              <div className="text-xs text-muted-foreground mt-1">
                                {child.description}
                              </div>
                            )}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      'px-4 py-2 text-sm font-medium transition-colors hover:text-primary rounded-md',
                      isActive(item.href)
                        ? 'text-primary bg-primary/10'
                        : 'text-muted-foreground'
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <Button variant="ghost" asChild>
              <Link href="/login">로그인</Link>
            </Button>
            <Button asChild>
              <Link href="/quote">무료 견적</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                {isOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetHeader>
                <SheetTitle className="flex items-center space-x-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-red-600">
                    <Flame className="h-5 w-5 text-white" />
                  </div>
                  <span>Fire Guard</span>
                </SheetTitle>
              </SheetHeader>

              <nav className="mt-6 flex flex-col space-y-2">
                {navigation.map((item) => (
                  <div key={item.href}>
                    {item.children ? (
                      <>
                        <div className="text-sm font-medium text-muted-foreground px-3 py-2">
                          {item.label}
                        </div>
                        <div className="ml-4 flex flex-col space-y-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setIsOpen(false)}
                              className={cn(
                                'rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent',
                                isActive(child.href) && 'bg-accent'
                              )}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          'rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent',
                          isActive(item.href) && 'bg-accent'
                        )}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}

                <div className="pt-4 flex flex-col space-y-2">
                  <Button variant="outline" asChild className="w-full">
                    <Link href="/login" onClick={() => setIsOpen(false)}>
                      로그인
                    </Link>
                  </Button>
                  <Button asChild className="w-full">
                    <Link href="/quote" onClick={() => setIsOpen(false)}>
                      무료 견적
                    </Link>
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
