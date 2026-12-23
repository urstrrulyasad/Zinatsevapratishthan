import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ServiceDetails from './pages/ServiceDetails';
import Donation from './pages/Donation';
import AdminLayout from './components/admin/AdminLayout';
import Login from './pages/admin/Login';
import PageEditor from './pages/admin/PageEditor';
import ThemeDesigner from './pages/admin/ThemeDesigner';
import DonateConfig from './pages/admin/DonateConfig';

import ScrollProgress from './components/ui/ScrollProgress';
import BackToTop from './components/ui/BackToTop';
import LanguageTransitionOverlay from './components/ui/LanguageTransitionOverlay';

// Public Layout includes Navbar and Footer
const PublicLayout = () => {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Outlet />
      <Footer />
      <BackToTop />
    </>
  );
};

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <LanguageTransitionOverlay />
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/service/:id" element={<ServiceDetails />} />
              <Route path="/donate" element={<Donation />} />
            </Route>

            {/* Admin Public Route (Login) */}
            <Route path="/admin/login" element={<Login />} />

            {/* Admin Protected Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route path="editor" element={<PageEditor />} />
              <Route path="theme" element={<ThemeDesigner />} />
              <Route path="donate-config" element={<DonateConfig />} />
              {/* Default redirect for /admin */}
              <Route index element={<PageEditor />} />
            </Route>
          </Routes>
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
