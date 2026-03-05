import { useSEO } from '../lib/seo';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import AuthButton from '../components/auth/AuthButton';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../hooks/useUserProfile';
import { User } from 'lucide-react';

export default function AuthPage() {
  useSEO('Login | Upolis', 'Login to your Upolis account to access your cart, wishlist, and orders.');

  const { identity } = useInternetIdentity();
  const { data: userProfile } = useGetCallerUserProfile();

  const isAuthenticated = !!identity;

  return (
    <div className="container mx-auto px-4 py-16">
      <Card className="mx-auto max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <User className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">
            {isAuthenticated ? 'Your Account' : 'Welcome to Upolis'}
          </CardTitle>
          <CardDescription>
            {isAuthenticated
              ? 'Manage your account and preferences'
              : 'Login with Internet Identity to access your account'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {isAuthenticated && userProfile && (
            <div className="rounded-lg border border-border bg-muted/30 p-4">
              <p className="text-sm text-muted-foreground">Logged in as</p>
              <p className="font-semibold">{userProfile.name}</p>
              {userProfile.email && <p className="text-sm text-muted-foreground">{userProfile.email}</p>}
            </div>
          )}
          <AuthButton />
          {!isAuthenticated && (
            <div className="rounded-lg border border-border bg-muted/30 p-4 text-sm text-muted-foreground">
              <p className="mb-2 font-semibold text-foreground">Why login?</p>
              <ul className="list-inside list-disc space-y-1">
                <li>Save items to your cart</li>
                <li>Create and manage your wishlist</li>
                <li>Leave product reviews</li>
                <li>Track your orders</li>
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
