import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { programsData } from '@/components/programs/data';
import BackButton from '@/components/ui/BackButton';
import DownloadsSection from '@/components/programs/DownloadsSection';

import EducationProgramLayout from '@/components/programs/layouts/EducationProgramLayout';
import WellbeingProgramLayout from '@/components/programs/layouts/WellbeingProgramLayout';
import ReforestationProgramLayout from '@/components/programs/layouts/ReforestationProgramLayout';
import Edu4TalentProgramLayout from '@/components/programs/layouts/Edu4TalentProgramLayout';
import ArtsSportsCommunityLayout from '@/components/programs/layouts/ArtsSportsCommunityLayout';
import CommunityOutreachLayout from '@/components/programs/layouts/CommunityOutreachLayout';
import AnimalHusbandryLayout from '@/components/programs/layouts/AnimalHusbandryLayout';
import HorticultureLayout from '@/components/programs/layouts/HorticultureLayout';
import NurseryReforestationLayout from '@/components/programs/layouts/NurseryReforestationLayout';
import OrchardApiaryLayout from '@/components/programs/layouts/OrchardApiaryLayout';
import DefaultProgramLayout from '@/components/programs/layouts/DefaultProgramLayout';

const ProgramDetailPage = () => {
  const { programSlug } = useParams();

  const parentProgram = programsData.find(p => p.subPrograms.some(sp => sp.slug === programSlug));
  const program = parentProgram?.subPrograms.find(sp => sp.slug === programSlug);

  useEffect(() => {
    // Debug log to ensure the correct slug is being resolved and passed down
    if (program) {
      console.log(`[ProgramDetailPage] Resolved Program Slug: ${program.slug} (Parent ID: ${parentProgram.id})`);
    } else {
      console.warn(`[ProgramDetailPage] Could not resolve program for slug: ${programSlug}`);
    }
  }, [program, programSlug, parentProgram]);

  if (!program || !parentProgram) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] text-center px-4">
        <h1 className="text-4xl font-bold text-destructive mb-4">Program Not Found</h1>
        <p className="text-lg text-dark-custom/80 mb-8">We couldn't find the program you were looking for.</p>
        <BackButton label="Back to All Programs" variant="default" className="rounded-full bg-primary text-white hover:bg-primary-hover pl-4 hover:pl-4" to="/programs" />
      </div>
    );
  }

  const getLayout = () => {
    if (program.slug === 'community-outreach-reforestation') {
      return <CommunityOutreachLayout program={program} />;
    }
    if (program.slug === 'animal-husbandry') {
      return <AnimalHusbandryLayout program={program} />;
    }
    if (program.slug === 'horticulture') {
      return <HorticultureLayout program={program} />;
    }
    if (program.slug === 'nursery-reforestation') {
      return <NurseryReforestationLayout program={program} />;
    }
    if (program.slug === 'orchard-apiary') {
      return <OrchardApiaryLayout program={program} />;
    }
    if (program.slug === 'ict-training') {
      return <DefaultProgramLayout program={program} />;
    }
    if (program.slug === 'career-guidance' || program.slug === 'entrepreneurship-skills') {
        return <Edu4TalentProgramLayout program={program} />;
    }

    switch (parentProgram.id) {
      case 'education':
        return <EducationProgramLayout program={program} />;
      case 'wellbeing':
        return <WellbeingProgramLayout program={program} />;
      case 'reforestation':
        return <ReforestationProgramLayout program={program} />;
      case 'arts-sports-community':
        return <ArtsSportsCommunityLayout program={program} />;
      default:
        return <DefaultProgramLayout program={program} />;
    }
  };

  return (
    <>
      {getLayout()}
      {/* Explicitly pass the program.slug to the downloads section to map correctly in DB */}
      <DownloadsSection programSlug={program.slug} />
    </>
  );
};

export default ProgramDetailPage;