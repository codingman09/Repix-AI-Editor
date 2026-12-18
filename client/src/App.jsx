import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import ProtectedRoute from "./components/common/ProtectedRoute";
import PublicLayout from "./components/layout/PublicLayout";
import StudioLayout from "./components/layout/StudioLayout";

import LandingPage from "./pages/Landing/LandingPage";
import LoginPage from "./pages/Auth/LoginPage";
import RegisterPage from "./pages/Auth/RegisterPage";
import DashboardPage from "./pages/Dashboard/DashboardPage";
import BackgroundRemoverPage from "./pages/BackgroundRemover/BackgroundRemoverPage";
import ImageResizerPage from "./pages/ImageResizer/ImageResizerPage";
import ImageCompressorPage from "./pages/ImageCompressor/ImageCompressorPage";
import ImageFiltersPage from "./pages/ImageFilters/ImageFiltersPage";
import FormatConverterPage from "./pages/FormatConverter/FormatConverterPage";
import UniversalConverterPage from "./pages/UniversalConverter/UniversalConverterPage";
import ObjectRemoverPage from "./pages/ObjectRemover/ObjectRemoverPage";
import ImageEnhancerPage from "./pages/ImageEnhancer/ImageEnhancerPage";
import BackgroundGeneratorPage from "./pages/BackgroundGenerator/BackgroundGeneratorPage";
import SocialMediaStudioPage from "./pages/SocialMediaStudio/SocialMediaStudioPage";
import ProjectsPage from "./pages/Projects/ProjectsPage";
import PricingPage from "./pages/Pricing/PricingPage";
import ProfilePage from "./pages/Settings/ProfilePage";
import SettingsPage from "./pages/Settings/SettingsPage";
import { PaymentSuccessPage, PaymentFailurePage } from "./pages/Pricing/PaymentResultPages";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/payment/success" element={<PaymentSuccessPage />} />
              <Route path="/payment/failure" element={<PaymentFailurePage />} />
            </Route>

            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected Studio Routes */}
            <Route
              element={
                <ProtectedRoute>
                  <StudioLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/tools/remove-bg" element={<BackgroundRemoverPage />} />
              <Route path="/tools/resizer" element={<ImageResizerPage />} />
              <Route path="/tools/compressor" element={<ImageCompressorPage />} />
              <Route path="/tools/filters" element={<ImageFiltersPage />} />
              <Route path="/tools/converter" element={<FormatConverterPage />} />
              <Route path="/tools/universal-converter" element={<UniversalConverterPage />} />
              <Route path="/tools/object-remover" element={<ObjectRemoverPage />} />
              <Route path="/tools/enhancer" element={<ImageEnhancerPage />} />
              <Route path="/tools/bg-generator" element={<BackgroundGeneratorPage />} />
              <Route path="/studio" element={<SocialMediaStudioPage />} />
              <Route path="/billing" element={<PricingPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ToastProvider>
  );
}
