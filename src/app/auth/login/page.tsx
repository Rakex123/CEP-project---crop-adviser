
"use client"
import AuthForm from '../components/auth-form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';


export default function LoginPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect');

  useEffect(() => {
    // If the user is logged in and not in a loading state, redirect them away from the login page.
    if (user && !loading) {
      router.push(redirectUrl || '/');
    }
  }, [user, loading, router, redirectUrl]);
  
  // While checking auth state, or if user exists, show a loading skeleton.
  if (loading || user) {
     return (
       <div className="container flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-12">
        <div className="w-full max-w-sm space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-10 w-full mt-4" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full mt-4" />
        </div>
      </div>
     );
  }

  // Only show the login form if the user is not logged in and auth state is loaded.
  return (
    <div className="container flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-12">
       {redirectUrl && (
        <Alert className="max-w-sm mb-6 bg-accent border-accent-foreground/20">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Authentication Required</AlertTitle>
          <AlertDescription>
            You must be logged in to access that page. Please log in to continue.
          </AlertDescription>
        </Alert>
      )}
      <AuthForm type="login" />
    </div>
  );
}
