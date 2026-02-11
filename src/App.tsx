import type { ReactNode } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AllNewsPage } from './pages/AllNewsPage';
import { HomePage } from './pages/HomePage';

function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-base font-sans">
      <main className="mx-auto max-w-[1240px] py-0">
        <Header />
        {children}
        <Footer />
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <HomePage />
          </Layout>
        }
      />
      <Route
        path="/news"
        element={
          <Layout>
            <AllNewsPage />
          </Layout>
        }
      />
    </Routes>
  );
}

export default App;
