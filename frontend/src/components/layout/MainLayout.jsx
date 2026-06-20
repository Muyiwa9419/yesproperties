import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import CompareTray from './CompareTray';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-plaster">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CompareTray />
    </div>
  );
}
