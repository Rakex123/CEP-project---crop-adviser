import AuthForm from '../components/auth-form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

export default function LoginPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const needsLogin = searchParams?.redirect;

  return (
    <div className="container flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-12">
       {needsLogin && (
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
