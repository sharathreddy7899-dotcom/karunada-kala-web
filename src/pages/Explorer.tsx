import { useState } from 'react';
import { ART_FORMS } from '@/constants';
import ArtCard from '@/components/ArtCard';
import { Search } from 'lucide-react';

export default function Explorer() {
  const [search, setSearch] = useState('');

  const filteredArts = ART_FORMS.filter(art => 
    art.name.toLowerCase().includes(search.toLowerCase()) ||
    art.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 pt-24 pb-32">
      <div className="mb-12 text-center md:text-left">
        <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-4 tracking-tighter uppercase">
          Karnataka’s <span className="text-red-700">Digital Atlas</span> of Pride
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
          Discover the authentic guardians of our heritage. From the rhythmic dance of Yakshagana to the intricate metalwork of Bidriware.
        </p>
      </div>

      <div className="relative mb-8 max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search art forms (e.g., Yakshagana, Toys...)"
          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all font-medium"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredArts.map(art => (
          <ArtCard key={art.id} art={art} />
        ))}
      </div>
    </div>
  );
}
