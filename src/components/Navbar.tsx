"use client";

import Link from "next/link";
import * as React from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

import { Bell, Search, Menu, Settings, LogOut, User } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

// --- Navigation Links ---
const navLinks = [
  { href: "/Dashboard", label: "Dashboard" },
  { href: "/brokers", label: "Brokers" },
  { href: "/issues", label: "Issues" },
  { href: "/reports", label: "Reports" },
  { href: "/analytics", label: "Analytics" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 md:px-6">
        {/* Left Side: Logo & Mobile Menu Trigger */}
        <div className="flex items-center gap-2">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0">
              <SheetHeader className="sr-only">
                <SheetTitle>Mobile Menu</SheetTitle>
                <SheetDescription>
                  Navigation links for the CiviHelp admin portal.
                </SheetDescription>
              </SheetHeader>
              <Link
                href="/dashboard"
                className="mr-6 flex items-center space-x-2 px-4"
                onClick={() => setIsOpen(false)}
              >
                <Image
                  src="/CIVIHELPLOGO.png"
                  alt="CiviHelp Logo"
                  width={24}
                  height={24}
                />
                <span className="text-2xl font-bold bg-gradient-to-br from-blue-600 to-green-500 bg-clip-text text-transparent">
                  CIVIHELP
                </span>
              </Link>
              <div className="flex flex-col space-y-2 pt-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "transition-colors hover:bg-accent px-4 py-2 rounded-l-md text-foreground/70",
                      pathname === link.href && "text-foreground bg-accent"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>

          <Link
            href="/dashboard"
            className="items-center space-x-2 hidden md:flex"
          >
            <Image
              src="/CIVIHELPLOGO.png"
              alt="CiviHelp Logo"
              width={28}
              height={28}
            />
            <span className="hidden font-bold sm:inline-block text-2xl tracking-tight bg-gradient-to-br from-blue-600 to-green-500 bg-clip-text text-transparent">
              CIVIHELP
            </span>
          </Link>
        </div>

        {/* Right Side: Nav links and Icons */}
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-2 text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "transition-colors hover:text-blue-600 px-3 py-2 rounded-md",
                  pathname === link.href
                    ? "text-blue-600 bg-blue-50"
                    : " text-black/80"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="w-full pl-9 h-9 rounded-full focus-visible:ring-1 focus-visible:ring-offset-0 focus-visible:ring-blue-500"
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="relative rounded-full hover:bg-blue-100/60 dark:hover:bg-blue-900/20"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
              <span className="sr-only">Notifications</span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="h-9 w-9 cursor-pointer transition-transform hover:scale-105">
                  <AvatarFallback>AD</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
