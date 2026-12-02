import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatbotWidget from '@/components/ChatbotWidget';
import BackToTopButton from '@/components/BackToTopButton';
import ProtectedRoute from '@/components/ProtectedRoute';
import ScrollToTop from '@/components/ScrollToTop';
import { AuthProvider } from '@/contexts/SupabaseAuthContext';
import { BackupAuthProvider } from '@/contexts/BackupAuthContext';
import { ThemeProvider } from '@/context/ThemeContext';

// Page Imports
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ProgramsPage from '@/pages/ProgramsPage';
import ProgramDetailPage from '@/pages/ProgramDetailPage';
import DonationPage from '@/pages/DonationPage';
import BankingDetailsPage from '@/pages/BankingDetailsPage';
import ContactPage from '@/pages/ContactPage';
import NewsPage from '@/pages/NewsPage';
import NewsDetailPage from '@/pages/NewsDetailPage';
import AdminPage from '@/pages/AdminPage';
import LoginPage from '@/pages/LoginPage';
import BackupPage from '@/pages/BackupPage';
import SubscribersPage from '@/pages/SubscribersPage';
import SuccessStoryPage from '@/pages/SuccessStoryPage';
import GalleryPage from '@/pages/GalleryPage';
import TeamPage from '@/pages/TeamPage';
import SponsorPage from '@/pages/SponsorPage';
import AnnualReportsPage from '@/pages/AnnualReportsPage';
import InKindDonationPage from '@/pages/InKindDonationPage';
import CaseStudyPage from '@/pages/CaseStudyPage';
import ProjectDetailPage from '@/pages/ProjectDetailPage';
import PaynowCheckoutPage from '@/pages/PaynowCheckoutPage';
import MfaGrantProjectPage from '@/pages/MfaGrantProjectPage';
import OakFoundationGrantPage from '@/pages/OakFoundationGrantPage';
import CanadianGrantPage from '@/pages/CanadianGrantPage';
import DownloadsPage from '@/pages/DownloadsPage';

// Sponsor A Child Pages
import SponsorAChildPage from '@/pages/SponsorAChildPage';
import ChildDetailPage from '@/pages/ChildDetailPage';
import ChildrenManagementPage from '@/pages/ChildrenManagementPage';
import SponsorshipFormPage from '@/pages/SponsorshipFormPage';
import SponsorshipApplicationsAdmin from '@/pages/SponsorshipApplicationsAdmin';

// Admin CMS & Backup
import AdminProgramsCMS from '@/pages/AdminProgramsCMS';
import BackupAdminDashboard from '@/pages/BackupAdminDashboard';

// Backup System Imports
import BackupSystemLayout from '@/components/backup-system/BackupSystemLayout';
import BackupSystemLogin from '@/pages/backup-system/BackupSystemLogin';
import BackupSystemDashboard from '@/pages/backup-system/BackupSystemDashboard';
import BackupSystemModulesPage from '@/pages/backup-system/BackupSystemModulesPage';
import UploadsPage from '@/pages/backup-system/UploadsPage';
import DocumentsPage from '@/pages/backup-system/DocumentsPage';
import BackupHistoryPage from '@/pages/backup-system/BackupHistoryPage';
import BackupSettingsPage from '@/pages/backup-system/BackupSettingsPage';
import BackupSchedulesPage from '@/pages/backup-system/BackupSchedulesPage';
import BackupSystemRoute from '@/components/backup-system/BackupSystemRoute';

function App() {
  const backupSystemRoutes = (
    <Route path="/backup-system" element={<BackupSystemLayout />}>
      <Route path="dashboard" element={<BackupSystemDashboard />} />
      <Route path="modules" element={<BackupSystemModulesPage />} />
      <Route path="documents" element={<DocumentsPage />} />
      <Route path="uploads" element={<UploadsPage />} />
      <Route path="history" element={<BackupHistoryPage />} />
      <Route path="schedules" element={<BackupSchedulesPage />} />
      <Route path="settings" element={<BackupSettingsPage />} />
    </Route>
  );

  return (
    <Router>
      <ScrollToTop />
      <AuthProvider>
        <BackupAuthProvider>
          <ThemeProvider>
            <div className="min-h-screen flex flex-col bg-background text-foreground font-sans antialiased">
              <Helmet>
                <title>Dzikwa Trust - Empowering Communities Through Education & Development</title>
                <meta
                  name="description"
                  content="Dzikwa Trust is dedicated to empowering communities through education, wellbeing programs, and sustainable development initiatives. Join us in making a difference."
                />
              </Helmet>

              <Navbar />

              <main className="flex-1 pt-20">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/team" element={<TeamPage />} />
                  <Route path="/programs" element={<ProgramsPage />} />
                  <Route path="/programs/:programSlug" element={<ProgramDetailPage />} />
                  
                  <Route path="/news" element={<NewsPage />} />
                  <Route path="/news/:newsSlug" element={<NewsDetailPage />} />
                  <Route path="/donate" element={<DonationPage />} />
                  <Route path="/banking-details" element={<BankingDetailsPage />} />
                  <Route path="/in-kind-donation" element={<InKindDonationPage />} />
                  <Route path="/sponsor" element={<SponsorPage />} />
                  
                  <Route path="/downloads" element={<DownloadsPage />} />

                  {/* Sponsorship Flow */}
                  <Route path="/sponsor-a-child" element={<SponsorAChildPage />} />
                  <Route path="/sponsor-a-child/:id" element={<ChildDetailPage />} />
                  <Route path="/sponsor-application/:childId" element={<SponsorshipFormPage />} />
                  <Route path="/sponsor-application/confirmation" element={<SponsorshipFormPage />} />

                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/story/:storySlug" element={<SuccessStoryPage />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/annual-reports" element={<AnnualReportsPage />} />
                  
                  {/* Projects & Grants */}
                  <Route path="/case-study/oak-foundation" element={<CaseStudyPage />} />
                  <Route path="/project/finland-mfa" element={<ProjectDetailPage />} />
                  <Route path="/mfa-grant-project" element={<MfaGrantProjectPage />} />
                  <Route path="/oak-foundation-grant" element={<OakFoundationGrantPage />} />
                  <Route path="/canadian-grant" element={<CanadianGrantPage />} />
                  <Route path="/paynow-checkout" element={<PaynowCheckoutPage />} />
                  
                  {/* Protected Admin Routes */}
                  <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
                  <Route path="/admin/sponsor-a-child" element={<ProtectedRoute><ChildrenManagementPage /></ProtectedRoute>} />
                  <Route path="/admin/sponsorship-applications" element={<ProtectedRoute><SponsorshipApplicationsAdmin /></ProtectedRoute>} />
                  <Route path="/admin/programs-cms" element={<ProtectedRoute><AdminProgramsCMS /></ProtectedRoute>} />
                  <Route path="/admin/subscribers" element={<ProtectedRoute><SubscribersPage /></ProtectedRoute>} />
                  <Route path="/admin/backups" element={<ProtectedRoute><BackupAdminDashboard /></ProtectedRoute>} />
                  
                  {/* Backup System */}
                  <Route path="/backup-portal" element={<ProtectedRoute><BackupPage /></ProtectedRoute>} />
                  <Route path="/backup-system/login" element={<BackupSystemLogin />} />
                  <Route element={<BackupSystemRoute />}>{backupSystemRoutes}</Route>

                </Routes>
              </main>

              <ChatbotWidget />
              <BackToTopButton />
              <Footer />
              <Toaster />
            </div>
          </ThemeProvider>
        </BackupAuthProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;