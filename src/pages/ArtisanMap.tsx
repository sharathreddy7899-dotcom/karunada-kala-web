import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { ARTISANS } from '@/constants';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Music } from 'lucide-react';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

export default function ArtisanMapPage() {
  const navigate = useNavigate();
  const [selectedArtisanId, setSelectedArtisanId] = useState<string | null>(null);

  if (!hasValidKey) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-gray-50 pt-24">
        <div className="max-w-md bg-white p-10 rounded-3xl shadow-xl border border-yellow-100">
          <div className="w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center mx-auto mb-6 text-black">
            <MapPinIcon size={32} />
          </div>
          <h2 className="text-2xl font-black mb-4 uppercase tracking-tight">Access Restricted</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            To view the Artisan Map, we need a <strong>Google Maps API Key</strong>. Please follow these steps:
          </p>
          <div className="text-left space-y-4 text-sm mb-8 bg-gray-50 p-6 rounded-2xl border border-gray-100">
            <p>1. Get an API key from <a href="https://console.cloud.google.com/google/maps-apis/start" target="_blank" className="text-red-700 font-bold underline">Google Cloud Console</a></p>
            <p>2. Open <strong>Settings</strong> (⚙️ icon) → <strong>Secrets</strong></p>
            <p>3. Add <code>GOOGLE_MAPS_PLATFORM_KEY</code> as secret</p>
          </div>
          <p className="text-xs text-gray-400">The map will automatically unlock after setup.</p>
        </div>
      </div>
    );
  }

  // Karnataka center approx
  const defaultCenter = { lat: 15.3173, lng: 75.7139 };

  return (
    <div className="w-full h-[calc(100vh-64px)] pt-16 relative">
      <APIProvider apiKey={API_KEY} version="weekly">
        <Map
          defaultCenter={defaultCenter}
          defaultZoom={7}
          mapId="ab696e1a49ab69c8" // Demo ID
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
          disableDefaultUI={true}
          zoomControl={true}
        >
          {ARTISANS.map((artisan) => (
            <AdvancedMarker
              key={artisan.id}
              position={{ lat: artisan.location.lat, lng: artisan.location.lng }}
              onClick={() => setSelectedArtisanId(artisan.id)}
            >
              <div className="relative">
                {artisan.isWorkshop ? (
                   <div className="bg-yellow-400 p-2 rounded-full border-2 border-white shadow-lg text-black">
                      <BookOpen size={20} />
                   </div>
                ) : (
                  <div className="bg-red-700 p-2 rounded-full border-2 border-white shadow-lg text-white">
                      <Music size={20} />
                   </div>
                )}
              </div>
            </AdvancedMarker>
          ))}
        </Map>
      </APIProvider>

      {/* Floating Info Card */}
      {selectedArtisanId && (
        <div className="absolute bottom-10 left-4 right-4 md:left-auto md:right-10 md:w-80 bg-white rounded-3xl shadow-2xl p-6 border border-gray-100 z-10 animate-in slide-in-from-bottom-5">
           {(() => {
             const artisan = ARTISANS.find(a => a.id === selectedArtisanId);
             if (!artisan) return null;
             return (
               <>
                 <div className="flex justify-between items-start mb-4">
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest",
                      artisan.isWorkshop ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    )}>
                      {artisan.isWorkshop ? 'Workshop' : 'Artisan'}
                    </span>
                    <button onClick={() => setSelectedArtisanId(null)} className="text-gray-400 hover:text-black">✕</button>
                 </div>
                 <h3 className="text-xl font-bold mb-1">{artisan.name}</h3>
                 <p className="text-sm text-gray-500 mb-4">{artisan.location.district}</p>
                 <button 
                  onClick={() => navigate(`/artisan/${artisan.id}`)}
                  className="w-full py-3 bg-red-700 text-white rounded-xl font-bold text-sm tracking-tight active:scale-95 transition-all"
                 >
                   VIEW PROFILE
                 </button>
               </>
             );
           })()}
        </div>
      )}

      {/* Legend */}
      <div className="absolute top-20 left-4 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-sm border border-gray-100 hidden md:block">
         <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-600">
               <div className="w-4 h-4 bg-yellow-400 rounded-full border-2 border-white shadow-sm" />
               WORKSHOPS / LEARNING
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-gray-600">
               <div className="w-4 h-4 bg-red-700 rounded-full border-2 border-white shadow-sm" />
               AUTHENIC ARTISANS
            </div>
         </div>
      </div>
    </div>
  );
}

function MapPinIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </svg>
  );
}
