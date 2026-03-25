import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, ShoppingCart, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { itemCount } = useCart();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/shop", label: "Shop" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-3 transition-transform hover:scale-105"
        >
          <img
            src="/assets/generated/shivam-saree-logo-transparent.dim_200x200.png"
            alt="Shivam Saree Sansar"
            className="h-10 w-10 object-contain"
          />
          <span className="text-xl font-bold text-saree-primary">
            Shivam Saree Sansar
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:items-center md:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative text-sm font-medium transition-colors hover:text-saree-primary ${
                currentPath === link.path
                  ? "text-saree-primary"
                  : "text-foreground/80"
              }`}
            >
              {link.label}
              {currentPath === link.path && (
                <span className="absolute -bottom-[21px] left-0 right-0 h-0.5 bg-saree-primary animate-in fade-in slide-in-from-bottom-1" />
              )}
            </Link>
          ))}
          <Link to="/cart">
            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-saree-primary/10 hover:text-saree-primary"
            >
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <Badge
                  variant="default"
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-saree-primary hover:bg-saree-primary"
                >
                  {itemCount}
                </Badge>
              )}
            </Button>
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <Link to="/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <Badge
                  variant="default"
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-saree-primary hover:bg-saree-primary"
                >
                  {itemCount}
                </Badge>
              )}
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-border/40 bg-background md:hidden animate-in slide-in-from-top-2">
          <nav className="container flex flex-col gap-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-medium transition-colors hover:text-saree-primary ${
                  currentPath === link.path
                    ? "text-saree-primary"
                    : "text-foreground/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/cart"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-sm font-medium transition-colors hover:text-saree-primary flex items-center gap-2 ${
                currentPath === "/cart"
                  ? "text-saree-primary"
                  : "text-foreground/80"
              }`}
            >
              <ShoppingCart className="h-4 w-4" />
              Cart {itemCount > 0 && `(${itemCount})`}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
