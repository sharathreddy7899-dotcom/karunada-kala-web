import { motion } from 'motion/react';
import { ArtForm } from '@/types';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ArtCard({ art }: { art: ArtForm }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm transition-all hover:shadow-xl"
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={art.imageUrl}
          alt={art.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2 py-0.5 rounded-full bg-yellow-400 text-black text-[10px] font-bold uppercase tracking-widest">
            {art.category}
          </span>
        </div>
        <h3 className="text-2xl font-bold mb-2 group-hover:text-yellow-400 transition-colors">{art.name}</h3>
        <p className="text-sm text-gray-300 line-clamp-2 mb-4 leading-relaxed">
          {art.description}
        </p>
        
        <Link 
          to={`/art/${art.id}`}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white group-hover:translate-x-1 transition-transform"
        >
          Explore More <ArrowRight size={14} className="text-yellow-400" />
        </Link>
      </div>
    </motion.div>
  );
}
