import { Routes, Route } from 'react-router-dom'
import { Navbar } from '@/components/Navbar'
import { Home } from '@/pages/Home'
import { CharacterDetail } from '@/pages/CharacterDetail'
import { Favorites } from '@/pages/Favorites'
import { NotFound } from '@/pages/NotFound'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/character/:id" element={<CharacterDetail />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="border-t border-hairline py-8 text-center">
        <p className="font-mono text-[11px] uppercase tracking-widest text-text-faint">
          Data via rickandmortyapi.com · Built with React, React Query & Zustand
        </p>
      </footer>
    </div>
  )
}

export default App
