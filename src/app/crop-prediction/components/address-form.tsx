"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type AddressFormProps = {
  onPredict: (coords: { lat: number; lng: number }) => void;
  onBack: () => void;
};

// Default coordinates for Mumbai, India.
// In a real application, you would use a geocoding API to convert the address to coordinates.
const MOCK_COORDINATES = { lat: 19.0760, lng: 72.8777 };

export default function AddressForm({ onPredict, onBack }: AddressFormProps) {
  const [pinCode, setPinCode] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinCode && !city && !stateName) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please enter at least one location field (Pincode, City, or State).",
      });
      return;
    }

    toast({
        title: "Using Demo Coordinates",
        description: "Address-to-coordinate conversion is not yet implemented. Using default coordinates for this demonstration.",
    });

    // In a future step, you would call a geocoding API here to get real coordinates.
    onPredict(MOCK_COORDINATES);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft />
          </Button>
          <div>
            <CardTitle className="font-headline">Enter Your Farm's Address</CardTitle>
            <CardDescription>Provide your farm's address to get a crop recommendation. Pincode is recommended for accuracy.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="grid gap-6">
          <div className="grid gap-2">
            <Label htmlFor="pincode">Pincode</Label>
            <Input
              id="pincode"
              placeholder="e.g., 400001"
              value={pinCode}
              onChange={(e) => setPinCode(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div className="grid gap-2">
                <Label htmlFor="city">City</Label>
                <Input
                id="city"
                placeholder="e.g., Mumbai"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="state">State</Label>
                <Input
                id="state"
                placeholder="e.g., Maharashtra"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full">
            Predict for this Address
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
