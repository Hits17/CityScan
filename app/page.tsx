import Sidebar from '@/components/Sidebar';
import MapViewport from '@/components/MapViewport';

export default function Home() {
  return (
    <main style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      <Sidebar />
      <MapViewport />
    </main>
  );
}
