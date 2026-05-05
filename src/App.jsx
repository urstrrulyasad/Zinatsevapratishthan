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
import Dashboard from './pages/admin/Dashboard';
import PageEditor from './pages/admin/PageEditor';
import ThemeDesigner from './pages/admin/ThemeDesigner';
import DonateConfig from './pages/admin/DonateConfig';

// Public Layout includes Navbar and Footer
const PublicLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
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
              <Route path="dashboard" element={<Dashboard />} />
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
