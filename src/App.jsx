import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import LandingPage from './pages/LandingPage';
import MenSection from './pages/MenSection';
import WomenSection from './pages/WomenSection';
import Jewellery from './pages/Jewellery';
import Venues from './pages/Venues';
import MakeupArtists from './pages/MakeupArtists';
import Checklist from './pages/Checklist';
import CartPage from './pages/CartPage';
import Rentals from './pages/Rentals';
import Catering from './pages/Catering';
import Decorators from './pages/Decorators';
import Entertainment from './pages/Entertainment';
import Photography from './pages/Photography';
import Accommodation from './pages/Accommodation';
import Vehicles from './pages/Vehicles';
import Gifts from './pages/Gifts';
import PreMarriage from './pages/PreMarriage';
import BudgetTracker from './pages/BudgetTracker';
import WeddingCalendar from './pages/WeddingCalendar';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div>
        <div style={{ fontSize: '5rem', marginBottom: '16px' }}>💒</div>
        <h1 style={{ fontFamily: 'var(--font-heading)' }}>Page Not Found</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>The page you&apos;re looking for doesn&apos;t exist.</p>
        <a href="/" className="btn btn-primary" style={{ marginTop: '24px' }}>Back to Home</a>
      </div>
    </div>
  );
}

/* Protected route — redirects to landing if not authenticated */
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/landing" replace />;
  }
  return children;
}

/* Main content with navbar/footer — only when authenticated */
function AuthenticatedLayout() {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: 'calc(100vh - var(--nav-height))' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/men" element={<MenSection />} />
          <Route path="/women" element={<WomenSection />} />
          <Route path="/jewellery" element={<Jewellery />} />
          <Route path="/venues" element={<Venues />} />
          <Route path="/makeup" element={<MakeupArtists />} />
          <Route path="/checklist" element={<Checklist />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/rentals" element={<Rentals />} />
          <Route path="/catering" element={<Catering />} />
          <Route path="/decorators" element={<Decorators />} />
          <Route path="/entertainment" element={<Entertainment />} />
          <Route path="/photography" element={<Photography />} />
          <Route path="/accommodation" element={<Accommodation />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/gifts" element={<Gifts />} />
          <Route path="/premwedding" element={<PreMarriage />} />
          <Route path="/budget" element={<BudgetTracker />} />
          <Route path="/calendar" element={<WeddingCalendar />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

/* App Router */
function AppRouter() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Landing / Login page — accessible when not logged in */}
        <Route
          path="/landing"
          element={isAuthenticated ? <Navigate to="/" replace /> : <LandingPage />}
        />
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/" replace /> : <LandingPage />}
        />
        {/* All other routes — protected */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <AuthenticatedLayout />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <AppRouter />
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
