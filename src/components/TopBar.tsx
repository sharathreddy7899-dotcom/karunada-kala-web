import { Link } from 'react-router-dom';

export default function TopBar() {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center px-4 justify-between z-50">
      <Link to="/" className="flex items-center gap-2">
        <div className="w-8 h-8 flex flex-col">
          <div className="flex-1 bg-[#FFC107]"></div>
          <div className="flex-1 bg-[#C62828]"></div>
        </div>
        <h1 className="font-bold text-lg tracking-tight text-gray-900">
          KARUNADA<span className="text-red-700">KALA</span>
        </h1>
      </Link>
      
      <div className="flex items-center gap-4">
        <div className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-red-700 transition-colors">Discover</Link>
          <Link to="/map" className="hover:text-red-700 transition-colors">Artisan Map</Link>
          <Link to="/events" className="hover:text-red-700 transition-colors">Events</Link>
        </div>
        <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" alt="Profile" className="w-8 h-8 rounded-full bg-yellow-100" />
        </button>
      </div>
    </header>
  );
}
