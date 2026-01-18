'use client'

import { APIProvider, Map as GoogleMap, AdvancedMarker } from '@vis.gl/react-google-maps';

export default function Map() {
  // IMPORTANT: Replace with your actual Google Maps API Key
  // You can get one from https://console.cloud.google.com/google/maps-apis/
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'YOUR_GOOGLE_MAPS_API_KEY';
  const position = { lat: -21.0428, lng: -48.5369 }; // Coordinates for Colina, SP

  if (apiKey === 'YOUR_GOOGLE_MAPS_API_KEY') {
    return (
      <div className="w-full h-full bg-muted flex items-center justify-center text-center p-4">
        <p className="text-muted-foreground">
          Google Maps API Key não configurada. Por favor, adicione sua chave em um arquivo .env.local como NEXT_PUBLIC_GOOGLE_MAPS_API_KEY.
        </p>
      </div>
    )
  }

  return (
    <APIProvider apiKey={apiKey}>
      <GoogleMap
        defaultCenter={position}
        defaultZoom={15}
        mapId="marmoraria-ramos-map"
        gestureHandling={'greedy'}
        disableDefaultUI={true}
      >
        <AdvancedMarker position={position} />
      </GoogleMap>
    </APIProvider>
  );
}
