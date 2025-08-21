import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Bell, Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from "react";

const Navigation = () => {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: "/projects", label: "Browse Projects" },
    { href: "/contractors", label: "Find Contractors" },
    { href: "/dashboard", label: "Dashboard" },
  ];

  const NavLinks = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      {navItems.map((item) => (
        <Link key={item.href} href={item.href}>
          <Button
            variant={location === item.href ? "default" : "ghost"}
            className={mobile ? "w-full justify-start" : ""}
            data-testid={`nav-${item.label.toLowerCase().replace(' ', '-')}`}
          >
            {item.label}
          </Button>
        </Link>
      ))}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/">
              <h1 className="text-2xl font-bold text-primary" data-testid="logo">
                RenovateConnect
              </h1>
            </Link>
            <nav className="hidden md:flex ml-10 space-x-8">
              <NavLinks />
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" data-testid="notifications-button">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                3
              </span>
            </Button>

            <Link href="/projects">
              <Button className="hidden sm:inline-flex" data-testid="post-project-button">
                Post Project
              </Button>
            </Link>

            <div className="hidden sm:flex items-center space-x-2">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40"
                alt="User profile"
                className="h-8 w-8 rounded-full object-cover"
                data-testid="user-avatar"
              />
              <span className="text-sm font-medium" data-testid="user-name">
                Mike Johnson
              </span>
            </div>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" data-testid="mobile-menu-button">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col space-y-4">
                  <NavLinks mobile />
                  <Link href="/projects">
                    <Button className="w-full" data-testid="mobile-post-project">
                      Post Project
                    </Button>
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
