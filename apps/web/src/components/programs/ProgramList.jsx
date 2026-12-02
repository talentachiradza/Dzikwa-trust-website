import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight, Search, X, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

// Import all layout components (for dynamic routing/referencing if needed)
import AnimalHusbandryLayout from './layouts/AnimalHusbandryLayout';
import ArtsSportsCommunityLayout from './layouts/ArtsSportsCommunityLayout';
import CommunityOutreachLayout from './layouts/CommunityOutreachLayout';
import DefaultProgramLayout from './layouts/DefaultProgramLayout';
import Edu4TalentProgramLayout from './layouts/Edu4TalentProgramLayout';
import EducationProgramLayout from './layouts/EducationProgramLayout';
import HorticultureLayout from './layouts/HorticultureLayout';
import NurseryReforestationLayout from './layouts/NurseryReforestationLayout';
import OrchardApiaryLayout from './layouts/OrchardApiaryLayout';
import ReforestationProgramLayout from './layouts/ReforestationProgramLayout';
import WellbeingProgramLayout from './layouts/WellbeingProgramLayout';

const CATEGORIES = [
  "Education",
  "Wellbeing",
  "Arts/Sports",
  "Reforestation",
  "Community Outreach",
  "Animal Husbandry",
  "Horticulture",
  "Nursery/Reforestation",
  "Orchard/Apiary"
];

const Highlight = ({ text, query }) => {
  if (!query) return <>{text}</>;
  const parts = text.split(new RegExp(`(${query})`, 'gi'));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark key={i} className="bg-primary/20 text-primary-custom font-medium rounded px-1">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
};

const ProgramList = ({ programs, expandedProgram, onToggle }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All'); // 'All', 'Main Programs', 'Sub-programs'
  const [categoryFilters, setCategoryFilters] = useState([]);

  const toggleCategory = (cat) => {
    setCategoryFilters(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setTypeFilter('All');
    setCategoryFilters([]);
  };

  const filteredData = useMemo(() => {
    if (!programs) return [];

    return programs.map(program => {
      const searchLower = searchQuery.toLowerCase();
      
      const programMatchesSearch = 
        !searchQuery || 
        program.title.toLowerCase().includes(searchLower) || 
        program.description.toLowerCase().includes(searchLower);

      const programMatchesCat = 
        categoryFilters.length === 0 || 
        categoryFilters.some(cat => {
          const catLower = cat.toLowerCase();
          if (catLower === 'arts/sports') return program.title.toLowerCase().includes('arts') || program.title.toLowerCase().includes('sports');
          return program.title.toLowerCase().includes(catLower) || program.description.toLowerCase().includes(catLower);
        });

      const filteredSubs = (program.subPrograms || []).filter(sub => {
        const subMatchesSearch = 
          !searchQuery || 
          sub.title.toLowerCase().includes(searchLower) || 
          sub.description.toLowerCase().includes(searchLower);
          
        const subMatchesCat = 
          categoryFilters.length === 0 ||
          categoryFilters.some(cat => {
            const catLower = cat.toLowerCase();
            if (catLower === 'arts/sports') return sub.title.toLowerCase().includes('arts') || sub.title.toLowerCase().includes('sports');
            if (catLower === 'nursery/reforestation') return sub.title.toLowerCase().includes('nursery') || sub.title.toLowerCase().includes('reforestation');
            if (catLower === 'orchard/apiary') return sub.title.toLowerCase().includes('orchard') || sub.title.toLowerCase().includes('apiary');
            return sub.title.toLowerCase().includes(catLower) || sub.description.toLowerCase().includes(catLower);
          });
          
        if (typeFilter === 'Main Programs') return false;
        return subMatchesSearch && subMatchesCat;
      });

      let includeProgram = false;

      if (typeFilter === 'Sub-programs') {
        includeProgram = filteredSubs.length > 0;
      } else if (typeFilter === 'Main Programs') {
        includeProgram = programMatchesSearch && programMatchesCat;
      } else {
        includeProgram = (programMatchesSearch && programMatchesCat) || filteredSubs.length > 0;
      }

      if (includeProgram) {
        return {
          ...program,
          subPrograms: (searchQuery || categoryFilters.length > 0 || typeFilter !== 'All') 
            ? filteredSubs 
            : program.subPrograms
        };
      }
      return null;
    }).filter(Boolean);
  }, [programs, searchQuery, typeFilter, categoryFilters]);

  const hasActiveFilters = searchQuery !== '' || typeFilter !== 'All' || categoryFilters.length > 0;
  const isFiltering = searchQuery !== '' || categoryFilters.length > 0;

  if (!programs || programs.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-xl text-muted-foreground">No programs available.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters Header */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border mb-8 space-y-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input 
            type="text" 
            placeholder="Search programs by name, description, or keywords..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 py-6 text-lg rounded-xl border-2 border-primary/20 focus-visible:border-primary focus-visible:ring-primary/20"
          />
        </div>
        
        <div className="flex flex-col xl:flex-row gap-6 justify-between items-start xl:items-center">
          <div className="space-y-2 flex-1">
            <span className="text-sm font-semibold text-muted-foreground block">Program Type</span>
            <div className="flex flex-wrap gap-2">
              {['All', 'Main Programs', 'Sub-programs'].map(type => (
                <Button
                  key={type}
                  variant={typeFilter === type ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTypeFilter(type)}
                  className="rounded-full font-medium"
                >
                  {type}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2 flex-[2]">
            <span className="text-sm font-semibold text-muted-foreground block">Categories</span>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <Button
                  key={cat}
                  variant={categoryFilters.includes(cat) ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleCategory(cat)}
                  className="rounded-full text-xs font-medium"
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Active Filters Display */}
        <AnimatePresence>
          {hasActiveFilters && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap items-center gap-2 pt-4 border-t"
            >
              <Filter className="w-4 h-4 text-muted-foreground mr-1" />
              <span className="text-sm font-medium text-muted-foreground mr-2">Active Filters:</span>
              
              {searchQuery && (
                <Badge variant="secondary" className="flex items-center gap-1 bg-primary/10 text-primary-custom hover:bg-primary/20 py-1">
                  Search: "{searchQuery}"
                  <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => setSearchQuery('')} />
                </Badge>
              )}
              
              {typeFilter !== 'All' && (
                <Badge variant="secondary" className="flex items-center gap-1 bg-primary/10 text-primary-custom hover:bg-primary/20 py-1">
                  Type: {typeFilter}
                  <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => setTypeFilter('All')} />
                </Badge>
              )}
              
              {categoryFilters.map(cat => (
                <Badge key={cat} variant="secondary" className="flex items-center gap-1 bg-primary/10 text-primary-custom hover:bg-primary/20 py-1">
                  {cat}
                  <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => toggleCategory(cat)} />
                </Badge>
              ))}
              
              <Button variant="ghost" size="sm" onClick={clearAllFilters} className="ml-auto text-xs h-7 text-muted-foreground hover:text-destructive">
                Clear All Filters
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Results Count */}
      {hasActiveFilters && (
        <div className="text-sm text-muted-foreground font-medium mb-4">
          Showing {filteredData.length} main {filteredData.length === 1 ? 'program' : 'programs'}
          {typeFilter !== 'Main Programs' && ` and ${filteredData.reduce((acc, p) => acc + (p.subPrograms?.length || 0), 0)} sub-programs`}
        </div>
      )}

      {filteredData.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="text-center py-16 bg-white rounded-2xl border border-dashed"
        >
          <Search className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-dark-custom mb-2">No programs found</h3>
          <p className="text-muted-foreground mb-6">We couldn't find any programs matching your current filters.</p>
          <Button onClick={clearAllFilters} variant="outline" className="rounded-full">
            Clear Filters
          </Button>
        </motion.div>
      ) : (
        <div className="program-list">
          {filteredData.map((program) => {
            const ProgramIcon = program.icon;
            // Force expand if filtering is active and subprograms exist
            const isExpanded = (isFiltering && program.subPrograms?.length > 0) || expandedProgram === program.id;
            const hasSubPrograms = program.subPrograms && program.subPrograms.length > 0;

            return (
              <motion.div
                key={program.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={`overflow-hidden shadow-lg rounded-2xl bg-white border-2 transition-all duration-300 ${
                  isExpanded ? 'border-primary-custom' : 'border-transparent'
                }`}
              >
                {/* Main Program Header */}
                <motion.header
                  layout
                  onClick={() => hasSubPrograms && onToggle(program.id)}
                  className={`card-container flex justify-between items-center ${
                    hasSubPrograms ? 'cursor-pointer hover:bg-gray-50' : ''
                  } transition-colors duration-200`}
                >
                  <div className="flex items-center gap-6 flex-1">
                    <div
                      className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl ${program.color} flex items-center justify-center flex-shrink-0 shadow-sm`}
                    >
                      <ProgramIcon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="program-title font-bold text-dark-custom mb-1 md:mb-2">
                        <Highlight text={program.title} query={searchQuery} />
                      </h3>
                      <p className="text-gray-600 hidden md:block leading-relaxed">
                        <Highlight text={program.description} query={searchQuery} />
                      </p>
                    </div>
                  </div>
                  {hasSubPrograms && (
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="ml-4 flex-shrink-0"
                    >
                      <ChevronDown className="w-6 h-6 md:w-7 md:h-7 text-primary-custom" />
                    </motion.div>
                  )}
                  {!hasSubPrograms && (
                    <Link to={`/programs/${program.slug}`} className="flex-shrink-0 ml-4 hidden sm:block">
                      <Button variant="outline" className="rounded-full">
                        View Details <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  )}
                </motion.header>

                {/* Mobile description & detail button */}
                <div className="md:hidden card-container pt-0 mt-0 pb-6 flex flex-col gap-4">
                  <p className="text-gray-600 text-sm">
                    <Highlight text={program.description} query={searchQuery} />
                  </p>
                  {!hasSubPrograms && (
                    <Link to={`/programs/${program.slug}`}>
                      <Button variant="outline" size="sm" className="w-full rounded-full">
                        View Details <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  )}
                </div>

                {/* Sub-Programs Section */}
                <AnimatePresence>
                  {isExpanded && hasSubPrograms && (
                    <motion.section
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className="bg-light-custom/30"
                    >
                      <div className="subprogram-list card-container">
                        {program.subPrograms.map((sub, index) => (
                          <motion.div
                            key={sub.slug}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            className="bg-white p-4 md:p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-border hover:border-primary-custom/30"
                          >
                            <div className="flex flex-col h-full justify-between gap-4">
                              <div>
                                <h4 className="subprogram-title font-bold text-dark-custom mb-2 flex items-center gap-2">
                                  <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-primary-custom flex-shrink-0" />
                                  <Highlight text={sub.title} query={searchQuery} />
                                </h4>
                                <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                                  <Highlight text={sub.description} query={searchQuery} />
                                </p>
                              </div>
                              <Link to={`/programs/${sub.slug}`} className="mt-auto block">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="w-full md:w-auto rounded-full hover:bg-primary-custom hover:text-white transition-colors"
                                >
                                  Learn More <ChevronRight className="w-4 h-4 ml-2" />
                                </Button>
                              </Link>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.section>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProgramList;