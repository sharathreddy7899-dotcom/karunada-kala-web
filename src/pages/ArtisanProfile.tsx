import { useParams, Link } from 'react-router-dom';
import { ARTISANS, ART_FORMS } from '@/constants';
import { ArrowLeft, Phone, MapPin, Package, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export default function ArtisanProfile() {
  const { id } = useParams();
  const artisan = ARTISANS.find(a => a.id === id);
  const [showSignup, setShowSignup] = useState(false);

  if (!artisan) return <div>Artisan not found</div>;
  const artForm = ART_FORMS.find(a => a.id === artisan.artFormId);

  const handleCall = () => {
    window.location.href = `tel:${artisan.phone}`;
  };

  return (
    <div className="pt-24 pb-32 max-w-5xl mx-auto px-4">
      <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-red-700 transition-colors mb-8 font-medium">
        <ArrowLeft size={18} /> Back
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Left Column: Info */}
        <div className="md:col-span-1">
          <div className="sticky top-24 space-y-6">
            <div className="relative group">
              <img 
                src={artisan.imageUrl} 
                alt={artisan.name} 
                className="w-full aspect-square rounded-3xl object-cover border-4 border-white shadow-xl"
              />
              {artisan.isWorkshop && (
                <div className="absolute -top-3 -right-3 bg-green-600 text-white p-2 rounded-xl shadow-lg flex items-center gap-2">
                  <BookOpen size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Guru-Shishya Workshop</span>
                </div>
              )}
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
              <h2 className="text-2xl font-black text-gray-900 leading-tight">{artisan.name}</h2>
              <div className="flex items-center gap-2 text-red-700 font-bold text-sm uppercase tracking-wider">
                {artForm?.name} Specialist
              </div>
              
              <div className="flex items-start gap-2 text-gray-500 text-sm">
                <MapPin size={18} className="shrink-0 text-gray-400" />
                <span>{artisan.location.address}, {artisan.location.district}</span>
              </div>

              <button 
                onClick={handleCall}
                className="w-full py-4 bg-red-700 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-800 transition-colors active:scale-95"
              >
                <Phone size={18} /> TAP TO CALL
              </button>

              {artisan.isWorkshop && (
                <button 
                  onClick={() => setShowSignup(true)}
                  className="w-full py-4 bg-yellow-400 text-black rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-yellow-500 transition-colors active:scale-95"
                >
                  <BookOpen size={18} /> REGISTER FOR WORKSHOP
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Bio & Products */}
        <div className="md:col-span-2 space-y-12">
          <section>
            <h3 className="text-xl font-bold text-gray-900 uppercase tracking-tight mb-4 flex items-center gap-2">
              <div className="w-1.5 h-6 bg-red-700" /> Artisan Journey
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed italic">
              "{artisan.bio}"
            </p>
          </section>

          <section>
             <h3 className="text-xl font-bold text-gray-900 uppercase tracking-tight mb-8 flex items-center gap-2">
              <div className="w-1.5 h-6 bg-yellow-400" /> Authentic Products
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {artisan.products.map(product => (
                <div key={product.id} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all">
                  <div className="aspect-square overflow-hidden bg-gray-50">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  </div>
                  <div className="p-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-gray-900">{product.name}</h4>
                      <p className="text-lg font-black text-red-700">{product.price}</p>
                    </div>
                    <button className="p-2 bg-gray-100 rounded-full hover:bg-red-700 hover:text-white transition-colors">
                      <Package size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 p-6 bg-gray-50 rounded-2xl border border-dashed border-gray-300 text-center">
              <p className="text-sm text-gray-500">Contact Artisan directly to browse more products and place orders.</p>
            </div>
          </section>
        </div>
      </div>

      {/* Workshop Signup Modal (Minimal Overlay) */}
      {showSignup && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
           <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl relative"
           >
              <div className="bg-red-700 p-6 text-white">
                <h3 className="text-2xl font-bold mb-1">Workshop Registration</h3>
                <p className="text-red-100 text-sm">Express interest in learning {artForm?.name} from {artisan.name}.</p>
              </div>
              <form className="p-6 space-y-4">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Full Name</label>
                  <input type="text" className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600" required />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Phone Number</label>
                  <input type="tel" className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600" required />
                </div>
                <div>
                   <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Preferred Date Range</label>
                   <input type="text" placeholder="e.g. Next month" className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600" />
                </div>
                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setShowSignup(false)} className="flex-1 py-3 text-gray-500 font-bold">Cancel</button>
                  <button type="submit" className="flex-[2] py-3 bg-red-700 text-white rounded-xl font-bold active:scale-95 transition-all">Submit Interest</button>
                </div>
              </form>
           </motion.div>
        </div>
      )}
    </div>
  );
}
