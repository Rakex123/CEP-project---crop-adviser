
"use client";

import { useState, useCallback, useMemo } from 'react';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Loader2, Pin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

const containerStyle = {
  width: '100%',
  height: '400px',
  borderRadius: '0.5rem',
};

// Default center: India
const defaultCenter = {
  lat: 20.5937,
  lng: 78.9629,
};

type MapPickerProps = {
  onPredict: (coords: { lat: number; lng: number }) => void;
  onBack: () => void;
};

export default function MapPicker({ onPredict, onBack }: MapPickerProps) {
  const [markerPosition, setMarkerPosition] = useState<{ lat: number; lng: number } | null>(null);
  const { toast } = useToast();

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey || "",
    libraries: ['places'],
  });

  const handleMapClick = useCallback((event: google.maps.MapMouseEvent) => {
    if (event.latLng) {
      setMarkerPosition({
        lat: event.latLng.lat(),
        lng: event.latLng.lng(),
      });
    }
  }, []);

  const handlePredictClick = () => {
    if (!markerPosition) {
      toast({
        variant: "destructive",
        title: "No Location Selected",
        description: "Please click on the map to select your farm's location.",
      });
      return;
    }
    onPredict(markerPosition);
  };
  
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
                <CardDescription>Could not load the map. Please ensure the Google Maps API key is configured correctly.</CardDescription>
              </div>
          </div>
        </CardHeader>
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
              <CardTitle className="font-headline">Select Farm Location</CardTitle>
              <CardDescription>Click on the map to place a pin on your farm. Pan and zoom to find the exact spot.</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="w-full h-[400px] rounded-lg overflow-hidden border">
          {isLoaded ? (
            <GoogleMap
              mapContainerStyle={containerStyle}
              center={defaultCenter}
              zoom={5}
              onClick={handleMapClick}
              options={{ 
                streetViewControl: false,
                mapTypeControl: false,
              }}
            >
              {markerPosition && <Marker position={markerPosition} />}
            </GoogleMap>
          ) : (
             <Skeleton className="w-full h-full" />
          )}
        </div>
        <div className="mt-4 text-center text-sm text-muted-foreground flex items-center justify-center gap-2">
            <Pin className="h-4 w-4" />
            {markerPosition 
                ? `Selected: Lat: ${markerPosition.lat.toFixed(4)}, Lng: ${markerPosition.lng.toFixed(4)}`
                : "No location selected yet."
            }
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handlePredictClick} className="w-full" disabled={!isLoaded}>
          Predict for this Location
        </Button>
      </CardFooter>
    </Card>
  );
}
