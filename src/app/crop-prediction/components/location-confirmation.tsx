"use client";

import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Check } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const containerStyle = {
  width: '100%',
  height: '400px',
  borderRadius: '0.5rem',
};

type LocationConfirmationProps = {
  coords: { lat: number; lng: number };
  onConfirm: () => void;
  onBack: () => void;
};

export default function LocationConfirmation({ coords, onConfirm, onBack }: LocationConfirmationProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey || "",
  });

  if (loadError) {
    return (
       <Card className="w-full max-w-4xl mx-auto">
        <CardHeader>
           <div className="flex items-center gap-4">
             <Button variant="ghost" size="icon" onClick={onBack}>
                <ArrowLeft />
             </Button>
              <div>
                <CardTitle className="font-headline">Map Unavailable</CardTitle>
                <CardDescription>Could not load the map to show your location. You can still proceed with the prediction.</CardDescription>
              </div>
          </div>
        </CardHeader>
        <CardFooter className="flex-col gap-4">
             <Button onClick={onConfirm} className="w-full">
                <Check className="mr-2" />
                Confirm & Predict Anyway
            </Button>
             <p className="text-sm text-muted-foreground">
                Your detected location: Lat: {coords.lat.toFixed(4)}, Lng: {coords.lng.toFixed(4)}
             </p>
        </CardFooter>
       </Card>
    )
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex items-center gap-4">
           <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft />
           </Button>
            <div>
              <CardTitle className="font-headline">Confirm Your Location</CardTitle>
              <CardDescription>We've detected your location. Please confirm this is correct before we generate your recommendation.</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="w-full h-[400px] rounded-lg overflow-hidden border">
          {isLoaded ? (
            <GoogleMap
              mapContainerStyle={containerStyle}
              center={coords}
              zoom={12}
              options={{ 
                streetViewControl: false,
                mapTypeControl: false,
                draggable: true,
                zoomControl: true,
              }}
            >
              <Marker position={coords} />
            </GoogleMap>
          ) : (
             <Skeleton className="w-full h-full" />
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={onConfirm} className="w-full">
          <Check className="mr-2" />
          Confirm & Predict for this Location
        </Button>
      </CardFooter>
    </Card>
  );
}
