"use client";

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

type AuthFormType = 'login' | 'signup';

export default function AuthForm({ type }: { type: AuthFormType }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { logIn, signUp } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const redirectUrl = searchParams.get('redirect') || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const isLogin = type === 'login';

    if (isLogin) {
      if (!email || !password) {
        toast({ variant: "destructive", title: "Validation Error", description: "Email and password are required." });
        setIsLoading(false);
        return;
      }
      
      try {
        await logIn({ email, password });
        toast({ title: "Welcome Back!", description: "You have been successfully logged in." });
        router.push(redirectUrl);
      } catch (error) {
        toast({ variant: "destructive", title: "Login Failed", description: "This is a prototype. Login failed." });
        setIsLoading(false);
      }

    } else { // Signup
      if (!name || !email || !password || !confirmPassword) {
        toast({ variant: "destructive", title: "Validation Error", description: "All fields are required." });
        setIsLoading(false);
        return;
      }
      if (password !== confirmPassword) {
        toast({ variant: "destructive", title: "Validation Error", description: "Passwords do not match." });
        setIsLoading(false);
        return;
      }
       try {
        await signUp({ name, email, password });
        toast({ title: "Account Created!", description: "Your account has been successfully created." });
        router.push(redirectUrl);
      } catch (error) {
        toast({ variant: "destructive", title: "Signup Failed", description: "This is a prototype. Signup failed." });
        setIsLoading(false);
      }
    }
  };

  const isLogin = type === 'login';

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">{isLogin ? 'Welcome Back!' : 'Create an Account'}</CardTitle>
        <CardDescription>
          {isLogin ? 'Enter your credentials to access your account.' : 'Enter your details below to create your account.'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4">
          {!isLogin && (
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isLoading}
              />
            </div>
          )}
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="m@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
            />
          </div>
          {!isLogin && (
             <div className="grid gap-2">
              <Label htmlFor="confirm-password">Confirm Password</Label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="••••••••"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>
          )}
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isLogin ? 'Login' : 'Sign Up'}
          </Button>
        </form>
        <div className="mt-4 text-center text-sm">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}
          <Link href={isLogin ? '/auth/signup' : '/auth/login'} className="underline ml-1">
            {isLogin ? 'Sign up' : 'Login'}
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
