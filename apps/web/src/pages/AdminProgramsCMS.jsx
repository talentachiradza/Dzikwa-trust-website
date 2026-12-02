import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { LayoutDashboard, Save, Globe } from 'lucide-react';
import ErrorBoundary from '@/components/cms/ErrorBoundary';

// Section Imports
import HeroSectionForm from '@/components/cms/sections/HeroSectionForm';
import VisionSectionForm from '@/components/cms/sections/VisionSectionForm';
import PillarsSectionForm from '@/components/cms/sections/PillarsSectionForm';
import GrantsSectionForm from '@/components/cms/sections/GrantsSectionForm';
import GallerySectionForm from '@/components/cms/sections/GallerySectionForm';
import TimelineSectionForm from '@/components/cms/sections/TimelineSectionForm';
import WeeklyScheduleSectionForm from '@/components/cms/sections/WeeklyScheduleSectionForm';
import GoalsAchievementsSectionForm from '@/components/cms/sections/GoalsAchievementsSectionForm';
import CertificationSectionForm from '@/components/cms/sections/CertificationSectionForm';
import InvolvementSectionForm from '@/components/cms/sections/InvolvementSectionForm';
import FAQSectionForm from '@/components/cms/sections/FAQSectionForm';

// Preview
import AdminProgramsPreview from '@/components/cms/AdminProgramsPreview';

const AdminProgramsCMS = () => {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('programs');
  const [activeSection, setActiveSection] = useState('hero');
  const [showPreview, setShowPreview] = useState(false);

  if (loading) return <div className="p-10 text-center">Loading admin interface...</div>;
  if (!user) return <Navigate to="/login" replace />;

  const sections = [
      { id: 'hero', label: 'Hero', component: <HeroSectionForm /> },
      { id: 'vision', label: 'Vision', component: <VisionSectionForm /> },
      { id: 'pillars', label: 'Pillars', component: <PillarsSectionForm /> },
      { id: 'grants', label: 'Grants', component: <GrantsSectionForm /> },
      { id: 'stats', label: 'Stats & Goals', component: <GoalsAchievementsSectionForm /> },
      { id: 'timeline', label: 'Timeline', component: <TimelineSectionForm /> },
      { id: 'schedule', label: 'Schedule', component: <WeeklyScheduleSectionForm /> },
      { id: 'gallery', label: 'Gallery', component: <GallerySectionForm /> },
      { id: 'certs', label: 'Certifications', component: <CertificationSectionForm /> },
      { id: 'involved', label: 'Get Involved', component: <InvolvementSectionForm /> },
      { id: 'faq', label: 'FAQs', component: <FAQSectionForm /> },
  ];

  if (showPreview) {
      return <AdminProgramsPreview onClose={() => setShowPreview(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Helmet><title>Programs CMS - Dzikwa Admin</title></Helmet>
      
      <header className="bg-white border-b sticky top-0 z-30 px-6 py-4 flex justify-between items-center shadow-sm">
         <div className="flex items-center gap-3">
             <LayoutDashboard className="w-6 h-6 text-primary-custom" />
             <h1 className="font-bold text-xl text-gray-900">Content Management System</h1>
         </div>
         <Button variant="outline" onClick={() => setShowPreview(true)}>
             <Globe className="w-4 h-4 mr-2" /> Live Preview
         </Button>
      </header>

      <main className="flex-1 container mx-auto p-4 md:p-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
             <TabsList className="mb-8 w-full justify-start border-b rounded-none bg-transparent p-0">
                <TabsTrigger value="programs" className="px-6 py-3 data-[state=active]:border-b-2 data-[state=active]:border-primary-custom data-[state=active]:text-primary-custom rounded-none bg-transparent">Programs Page</TabsTrigger>
                <TabsTrigger value="settings" disabled className="px-6 py-3 opacity-50 cursor-not-allowed">Settings</TabsTrigger>
             </TabsList>

             <TabsContent value="programs" className="flex flex-col md:flex-row gap-6 items-start">
                 {/* Sidebar Navigation */}
                 <div className="w-full md:w-64 shrink-0 bg-white rounded-lg shadow-sm border p-2">
                     <nav className="space-y-1">
                        {sections.map(section => (
                            <button
                                key={section.id}
                                onClick={() => setActiveSection(section.id)}
                                className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                                    activeSection === section.id 
                                    ? 'bg-primary-custom/5 text-primary-custom border-l-4 border-primary-custom' 
                                    : 'text-gray-600 hover:bg-gray-50'
                                }`}
                            >
                                {section.label}
                            </button>
                        ))}
                     </nav>
                 </div>

                 {/* Editor Area */}
                 <div className="flex-1 bg-white rounded-lg border shadow-sm p-6 min-h-[500px]">
                    <ErrorBoundary key={activeSection}>
                        <div className="animate-in fade-in duration-300">
                            {sections.find(s => s.id === activeSection)?.component}
                        </div>
                    </ErrorBoundary>
                 </div>
             </TabsContent>
          </Tabs>
      </main>
    </div>
  );
};

export default AdminProgramsCMS;