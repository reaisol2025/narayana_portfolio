import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import WaveBackground from './WaveBackground';
import ScrollProgress from './ScrollProgress';

export default function Layout() {
  return (
    <>
      <ScrollProgress />
      <WaveBackground />
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}
