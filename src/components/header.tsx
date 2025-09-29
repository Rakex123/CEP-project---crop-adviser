import Link from 'next/link';
import Logo from '@/components/logo';
import AuthButton from '@/components/auth-button';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Logo />
        <nav className="ml-10 hidden items-center space-x-6 text-sm font-medium md:flex">
          <Link href="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <Link href="/#about-us" className="transition-colors hover:text-primary">
            About
          </Link>
          <Link href="/crop-search" className="transition-colors hover:text-primary">
            Crop Search
          </Link>
          <Link href="/crop-prediction" className="transition-colors hover:text-primary">
            Prediction
          </Link>
          <Link href="/dashboard" className="transition-colors hover:text-primary">
            Dashboard
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end">
          <AuthButton />
        </div>
      </div>
    </header>
  );
}
