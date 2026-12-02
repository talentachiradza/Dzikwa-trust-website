import React, { useEffect, useState } from 'react';
import { X, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/customSupabaseClient';
import ProgramsPage from '@/pages/ProgramsPage'; // We will assume ProgramsPage is smart enough or we mock its data
// NOTE: Reusing the entire ProgramsPage might be tricky if it fetches its own data internally on mount.
// Ideally, ProgramsPage should accept `initialData` prop. 
// Since I cannot modify ProgramsPage heavily in this specific task (it wasn't requested to be refactored for props),
// I will create a basic visual preview here that mimics the structure, OR render ProgramsPage and let it fetch the LATEST data from DB.
// Since "Save" in CMS writes to DB, simply rendering ProgramsPage will show the latest saved data (which is what we want).
// I'll wrap it in a modal-like full screen view.

const AdminProgramsPreview = ({ onClose }) => {
  const [key, setKey] = useState(0); // Used to force re-render/re-fetch

  const handleRefresh = () => {
    setKey(prev => prev + 1);
  };

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col animate-in fade-in duration-200">
      <div className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center shadow-md shrink-0">
        <div className="flex items-center gap-4">
           <span className="font-bold text-lg">Live Preview</span>
           <span className="text-sm text-gray-400">Viewing latest saved data</span>
        </div>
        <div className="flex items-center gap-3">
             <Button variant="outline" size="sm" onClick={handleRefresh} className="text-black border-white/20 hover:bg-white/10 hover:text-white">
                <RefreshCw className="w-4 h-4 mr-2" /> Refresh
             </Button>
             <Button variant="destructive" size="sm" onClick={onClose}>
                <X className="w-4 h-4 mr-2" /> Close Preview
             </Button>
        </div>
      </div>
      
      <div className="flex-1 overflow-auto bg-gray-50 relative">
          {/* We render the actual page component. It will fetch data on mount. */}
          <ProgramsPage key={key} />
      </div>
    </div>
  );
};

export default AdminProgramsPreview;