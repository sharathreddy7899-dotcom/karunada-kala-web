import { useParams, Link } from 'react-router-dom';
import { ART_FORMS, ARTISANS } from '@/constants';
import { ArrowLeft, Play, Info, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export default function ArtDetail() {
  const { id } = useParams();
  const art = ART_FORMS.find(a => a.id === id);

  if (!art) return <div>Art form not found</div>;

  const relatedArtisans = ARTISANS.filter(a => a.artFormId === id);

  return (
    <div className="pt-24 pb-32 max-w-7xl mx-auto px-4">
      <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-red-700 transition-colors mb-8 font-medium">
        <ArrowLeft size={18} /> Back to Explorer
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="inline-block px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            {art.category}
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 uppercase tracking-tighter">
            {art.name}
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            {art.description}
          </p>

          <div className="bg-yellow-50 p-8 rounded-3xl border border-yellow-200">
            <div className="flex items-center gap-3 mb-4">
              <Info className="text-yellow-700" size={24} />
              <h3 className="text-lg font-bold text-yellow-900 uppercase tracking-tight">Cultural Heritage & History</h3>
            </div>
            <p className="text-yellow-800 leading-relaxed">
              {art.history}
            </p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
          <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-2xl relative group bg-black">
             <iframe 
                width="100%" 
                height="100%" 
                src={art.videoUrl} 
                title={art.name} 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
                className="opacity-90 group-hover:opacity-100 transition-opacity"
              ></iframe>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-500 justify-center">
            <Play size={16} /> Authentic Performance Demonstration
          </div>
        </motion.div>
      </div>

      <div className="border-t border-gray-100 pt-20">
        <h3 className="text-3xl font-black text-gray-900 mb-10 uppercase tracking-tight">
          Authentic <span className="text-red-700">Artisans</span> & Workshops
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedArtisans.length > 0 ? (
            relatedArtisans.map(artisan => (
              <Link
                key={artisan.id}
                to={`/artisan/${artisan.id}`}
                className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img src={artisan.imageUrl} alt={artisan.name} className="w-16 h-16 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all border-2 border-transparent group-hover:border-yellow-400" />
                  <div>
                    <h4 className="font-bold text-gray-900 group-hover:text-red-700 transition-colors">{artisan.name}</h4>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <MapPin size={12} /> {artisan.location.district}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  {artisan.isWorkshop && (
                    <span className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded font-bold uppercase">Learning Center</span>
                  )}
                  <span className="text-[10px] bg-red-100 text-red-700 px-2 py-1 rounded font-bold uppercase">Tap to Call</span>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full py-12 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-300">
               <p className="text-gray-500">No artisan profiles available for this art form yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
