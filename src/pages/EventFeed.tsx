import { ART_FORMS, EVENTS } from '@/constants';
import { MapPin, Calendar, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function EventFeed() {
  return (
    <div className="pt-24 pb-32 max-w-4xl mx-auto px-4">
      <div className="mb-12">
        <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-4 tracking-tighter uppercase">
          Live <span className="text-yellow-500">Performances</span> Nearby
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
          Witness the magic of Karnataka's traditional performing arts. From temple squares to municipal halls.
        </p>
      </div>

      <div className="space-y-6">
        {EVENTS.map((event, index) => {
          const art = ART_FORMS.find(a => a.id === event.artFormId);
          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col md:flex-row hover:shadow-md transition-shadow"
            >
              <div className="w-full md:w-48 h-48 bg-gray-100">
                <img src={art?.imageUrl} alt={event.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded uppercase">{art?.name}</span>
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-2">{event.title}</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-gray-400" /> {event.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-gray-400" /> {event.time}
                    </div>
                    <div className="flex items-center gap-2 col-span-2">
                      <MapPin size={16} className="text-gray-400 shrink-0" /> {event.locationName}
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 flex items-center justify-between border-t border-gray-50 pt-4">
                  <span className="text-xs text-gray-400 font-medium">Organized by {event.organizer}</span>
                  <button className="flex items-center gap-1 text-red-700 font-bold text-sm hover:gap-2 transition-all">
                    VIEW ON MAP <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}

        {EVENTS.length === 0 && (
          <div className="py-20 text-center bg-gray-50 rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-500">No upcoming events listed. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}
