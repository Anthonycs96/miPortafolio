'use client';

import "@/styles/globals.css";
import "@/styles/folio.css";
import { useEffect, useState } from "react";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AudioPlayer from '@/components/AudioPlayer';
import SpotifyTracks from '@/components/SpotifyTracks';

const Layout = ({ children }) => {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const isDark = localStorage.getItem('portfolio-theme') !== 'light';
    document.documentElement.classList.toggle('dark', isDark);
    setDark(isDark);
  }, []);

  function toggleTheme() {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('portfolio-theme', next ? 'dark' : 'light');
    setDark(next);
  }

  return (
    <>
      <title>Anthony Carhuayalle · Desarrollo de software</title>
      <meta name="description" content="Portafolio de Anthony Carhuayalle. Conoce Movendi GO, un SaaS para transporte, restaurantes, tiendas y gestión de citas." />
      <div className="relative min-h-screen flex flex-col" style={{ zIndex: 1 }}>
        <Navbar dark={dark} onToggleTheme={toggleTheme} />
        <main className="flex-grow relative" style={{ zIndex: 1 }}>
          {children}
        </main>
        <Footer />
        <AudioPlayer />
        <SpotifyTracks />
      </div>
    </>
  );
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="dark">
      <body className="antialiased">
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
