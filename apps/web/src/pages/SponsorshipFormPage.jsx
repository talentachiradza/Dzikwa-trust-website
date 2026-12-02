import React from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import SponsorshipForm from '@/components/sponsorship/SponsorshipForm';
import SponsorshipConfirmation from '@/components/sponsorship/SponsorshipConfirmation';
import BackButton from '@/components/ui/BackButton';

const SponsorshipFormPage = () => {
  const { childId } = useParams();
  const location = useLocation();
  const isConfirmation = location.pathname.includes('/confirmation');

  return (
    <>
      <Helmet>
         <title>{isConfirmation ? "Application Received" : "Sponsor a Child"} - Dzikwa Trust</title>
      </Helmet>
      
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
         <div className="max-w-4xl mx-auto">
             {!isConfirmation && (
                 <div className="mb-6">
                    <BackButton to={childId ? `/sponsor-a-child/${childId}` : '/sponsor-a-child'} label="Back" />
                    <div className="mt-4 text-center">
                        <h1 className="text-3xl font-bold text-gray-900">Sponsorship Application</h1>
                        <p className="mt-2 text-gray-600">Complete the form below to begin your sponsorship journey.</p>
                    </div>
                 </div>
             )}
             
             {isConfirmation ? (
                 <SponsorshipConfirmation />
             ) : (
                 <SponsorshipForm childId={childId} />
             )}
         </div>
      </div>
    </>
  );
};

export default SponsorshipFormPage;