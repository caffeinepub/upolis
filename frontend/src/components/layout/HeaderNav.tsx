import { Link, useNavigate } from '@tanstack/react-router';
import { ShoppingCart, Heart, Menu, X, User } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useGetCart } from '../../hooks/useQueries';
import { useGetWishlist } from '../../hooks/useQueries';
import { useGetCallerUserProfile } from '../../hooks/useUserProfile';
import Wordmark from '../brand/Wordmark';

export default function HeaderNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  
  const { data: cart } = useGetCart();
  const { data: wishlist } = useGetWishlist();
  const { data: userProfile } = useGetCallerUserProfile();

  const cartCount = cart?.length || 0;
  const wishlistCount = wishlist?.length || 0;

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img 
            src="/assets/generated/upolis-monogram.dim_512x512.png" 
            alt="Upolis" 
            className="h-8 w-8"
          />
          <Wordmark />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
              activeProps={{ className: 'text-foreground' }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Wishlist */}
          <Button
            variant="ghost"
            size="icon"
            className="relative hidden sm:inline-flex"
            onClick={() => navigate({ to: '/shop' })}
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {wishlistCount}
              </span>
            )}
          </Button>

          {/* Cart */}
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => navigate({ to: '/cart' })}
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {cartCount}
              </span>
            )}
          </Button>

          {/* Auth */}
          {isAuthenticated && userProfile ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate({ to: '/auth' })}
              className="hidden sm:inline-flex"
            >
              <User className="mr-2 h-4 w-4" />
              {userProfile.name}
            </Button>
          ) : (
            <Button
              variant="default"
              size="sm"
              onClick={() => navigate({ to: '/auth' })}
              className="hidden sm:inline-flex"
            >
              Login
            </Button>
          )}

          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <nav className="flex flex-col gap-4 pt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-lg font-medium text-foreground/80 transition-colors hover:text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="my-4 border-t border-border" />
                {isAuthenticated && userProfile ? (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate({ to: '/auth' });
                    }}
                  >
                    <User className="mr-2 h-4 w-4" />
                    {userProfile.name}
                  </Button>
                ) : (
                  <Button
                    variant="default"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate({ to: '/auth' });
                    }}
                  >
                    Login
                  </Button>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
