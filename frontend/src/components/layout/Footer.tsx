import { Link } from '@tanstack/react-router';
import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(window.location.hostname || 'upolis-app');

  return (
    <footer className="border-t border-border/40 bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img 
                src="/assets/generated/upolis-monogram.dim_512x512.png" 
                alt="Upolis" 
                className="h-8 w-8"
              />
              <h3 className="text-xl font-bold tracking-tight">UPOLIS</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Crafted for the Modern Man
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/shop" className="transition-colors hover:text-foreground">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/shop" search={{ category: 'Shirt' }} className="transition-colors hover:text-foreground">
                  Shirts
                </Link>
              </li>
              <li>
                <Link to="/shop" search={{ category: 'T-Shirt' }} className="transition-colors hover:text-foreground">
                  T-Shirts
                </Link>
              </li>
              <li>
                <Link to="/shop" search={{ category: 'Jeans' }} className="transition-colors hover:text-foreground">
                  Jeans
                </Link>
              </li>
              <li>
                <Link to="/shop" search={{ category: 'Jacket' }} className="transition-colors hover:text-foreground">
                  Jackets
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/about" className="transition-colors hover:text-foreground">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-foreground">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">Account</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/auth" className="transition-colors hover:text-foreground">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition-colors hover:text-foreground">
                  Cart
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          <p>
            © {currentYear} Upolis. All rights reserved.
          </p>
          <p className="mt-2 flex items-center justify-center gap-1">
            Built with <Heart className="h-4 w-4 fill-red-500 text-red-500" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline-offset-4 hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
