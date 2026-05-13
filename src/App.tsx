import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from '@/components/AppLayout';
import Explorer from '@/pages/Explorer';
import ArtDetail from '@/pages/ArtDetail';
import ArtisanProfile from '@/pages/ArtisanProfile';
import EventFeed from '@/pages/EventFeed';
import ArtisanMapPage from '@/pages/ArtisanMap';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Explorer />} />
          <Route path="/art/:id" element={<ArtDetail />} />
          <Route path="/artisan/:id" element={<ArtisanProfile />} />
          <Route path="/events" element={<EventFeed />} />
          <Route path="/map" element={<ArtisanMapPage />} />
          <Route path="/profile" element={<div className="pt-24 px-4 text-center">User Profile Section (Login Required)</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
