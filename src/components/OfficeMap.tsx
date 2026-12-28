import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';

interface ResolvedPlace {
  lat: number;
  lng: number;
  displayName: string;
  formattedAddress: string;
}

function HargeisaMapInner({ query, orgName }: { query: string; orgName: string }) {
  const status = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [place, setPlace] = useState<ResolvedPlace | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();
  const lastKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!placesLib || !query) return;
    if (lastKeyRef.current === query) return;
    lastKeyRef.current = query;

    let cancelled = false;
    (async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: query,
          fields: ['displayName', 'formattedAddress', 'location'],
          maxResultCount: 1,
        });
        if (cancelled) return;
        const first = places?.[0];
        if (first?.location) {
          setPlace({
            lat: first.location.lat(),
            lng: first.location.lng(),
            displayName: first.displayName || query,
            formattedAddress: first.formattedAddress || query,
          });
          setLookupError(null);
        } else {
          setLookupError('Location details could not be resolved right now.');
        }
      } catch (err) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429') || msg.includes('Quota')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError('Unable to load live map data for this location.');
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [placesLib, query]);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE || lookupError) {
    return (
      <div className="flex h-full min-h-[340px] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#111411] p-8 text-center">
        <MapPin className="h-8 w-8 text-[#1D7E00] dark:text-[#5BFF24]" />
        <p className="font-display font-semibold text-slate-900 dark:text-white">{orgName}</p>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm">
          {query}. {lookupError || 'Interactive map could not be loaded.'}
        </p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary px-4 py-2"
        >
          Open in Google Maps
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    );
  }

  if (!place) {
    return (
      <div className="flex h-full min-h-[340px] items-center justify-center rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#111411]">
        <p className="text-sm text-slate-500 dark:text-slate-400">Loading interactive map…</p>
      </div>
    );
  }

  return (
    <div className="h-full min-h-[340px] w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: place.lat, lng: place.lng }}
        defaultZoom={12}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%', minHeight: '340px' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={{ lat: place.lat, lng: place.lng }}
          onClick={() => setInfoOpen(true)}
          title={orgName}
        >
          <Pin background="#3BE300" borderColor="#1D7E00" glyphColor="#070C05" />
        </AdvancedMarker>
        {infoOpen && marker && (
          <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)}>
            <div className="p-1 text-slate-900">
              <p className="font-semibold text-sm">{orgName}</p>
              <p className="text-xs text-slate-600 mt-0.5">{place.formattedAddress}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D7E00] hover:underline mt-1.5"
              >
                View on Google Maps
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function OfficeMap({ location, orgName }: { location: string; orgName: string }) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div className="flex h-full min-h-[340px] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#111411] p-8 text-center">
        <MapPin className="h-8 w-8 text-[#1D7E00] dark:text-[#5BFF24]" />
        <p className="font-display font-semibold text-slate-900 dark:text-white">{location}</p>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Add VITE_GOOGLE_MAPS_API_KEY to enable the interactive map view.
        </p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary px-4 py-2"
        >
          Open in Google Maps
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey} language="en" region="SO">
      <HargeisaMapInner query={location} orgName={orgName} />
    </APIProvider>
  );
}
