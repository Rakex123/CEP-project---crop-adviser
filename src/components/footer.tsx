import Link from 'next/link';
import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Twitter, Linkedin, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Logo and About */}
          <div className="space-y-4">
            <div className="flex justify-center md:justify-start">
              <Logo />
            </div>
            <p className="text-muted-foreground text-sm max-w-sm mx-auto md:mx-0">
              Empowering farmers with AI-driven insights for better crop yield and sustainability.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-headline text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/#about-us" className="text-sm text-muted-foreground hover:text-primary transition-colors">About</Link></li>
              <li><Link href="/crop-search" className="text-sm text-muted-foreground hover:text-primary transition-colors">Crop Search</Link></li>
              <li><Link href="/crop-prediction" className="text-sm text-muted-foreground hover:text-primary transition-colors">Prediction</Link></li>
              <li><Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">Dashboard</Link></li>
            </ul>
          </div>
          
          {/* Social and Legal */}
          <div className="space-y-4">
             <h3 className="font-headline text-lg font-semibold">Connect With Us</h3>
             <div className="flex justify-center md:justify-start space-x-4">
                <Button variant="ghost" size="icon" asChild>
                    <a href="#" aria-label="Twitter"><Twitter className="h-5 w-5 text-muted-foreground" /></a>
                </Button>
                 <Button variant="ghost" size="icon" asChild>
                    <a href="#" aria-label="LinkedIn"><Linkedin className="h-5 w-5 text-muted-foreground" /></a>
                </Button>
                 <Button variant="ghost" size="icon" asChild>
                    <a href="#" aria-label="Facebook"><Facebook className="h-5 w-5 text-muted-foreground" /></a>
                </Button>
             </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} SmartCrop Advisor. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
