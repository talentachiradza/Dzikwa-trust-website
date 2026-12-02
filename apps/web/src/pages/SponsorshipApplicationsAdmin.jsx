import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { customSupabaseClient as supabase } from '@/lib/customSupabaseClient';
import { getSponsorshipApplications, getSponsorshipStatistics } from '@/service/serviceApi';
import ApplicationCard from '@/components/sponsorship/ApplicationCard';
import ApplicationDetailModal from '@/components/sponsorship/ApplicationDetailModal';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Search, Filter, RefreshCw, Download, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/components/ui/use-toast';

const SponsorshipApplicationsAdmin = () => {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({ pending: 0, approved: 0, rejected: 0, totalMonthlyRevenue: 0 });
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ search: '', status: 'All', sort: 'newest' });
  const [selectedApp, setSelectedApp] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { toast } = useToast();

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
        console.log("Fetching sponsorship applications with filters:", filters);
        
        const appsData = await getSponsorshipApplications({ 
            search: filters.search, 
            status: filters.status === 'All' ? null : filters.status,
            sort: filters.sort
        });
        
        console.log("Applications fetched successfully:", appsData.data.length);
        setApplications(appsData.data || []);
        
        const statsData = await getSponsorshipStatistics();
        setStats(statsData);
    } catch (err) {
        console.error("Failed to fetch applications:", err);
        setError("Unable to load applications. Please check your connection and try again.");
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [filters]);

  const handleAppClick = (app) => {
      setSelectedApp(app);
      setIsModalOpen(true);
  };

  const handleFilterChange = (key, value) => {
      setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleExportCSV = async () => {
      setExporting(true);
      try {
          // Fetch all records for export without current UI pagination/filters limitations
          const { data, error: exportError } = await supabase
              .from('sponsorship_applications')
              .select('*');
              
          if (exportError) throw exportError;
          
          if (!data || data.length === 0) {
              toast({ title: "Export Failed", description: "No applications found to export.", variant: "destructive" });
              return;
          }

          const headers = [
              "id", "child_id", "sponsor_full_name", "sponsor_email", "sponsor_phone", 
              "sponsor_country", "sponsor_city", "sponsor_postal_code", "sponsor_address", 
              "sponsorship_type", "monthly_amount", "payment_method", "billing_frequency", 
              "preferred_start_date", "duration", "how_heard_about_us", "receive_updates", 
              "special_message", "additional_comments", "consent_terms", "consent_communications", 
              "consent_newsletter", "application_status", "submitted_at", "updated_at", "admin_notes"
          ];
          
          const csvRows = [headers.join(',')];
          
          data.forEach(row => {
              const values = headers.map(header => {
                  const val = row[header];
                  if (val === null || val === undefined) return '""';
                  // Escape quotes
                  const strVal = String(val).replace(/"/g, '""');
                  return `"${strVal}"`;
              });
              csvRows.push(values.join(','));
          });
          
          const csvString = csvRows.join('\n');
          const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
          
          const link = document.createElement('a');
          const url = URL.createObjectURL(blob);
          const dateStr = new Date().toISOString().split('T')[0];
          
          link.setAttribute('href', url);
          link.setAttribute('download', `sponsorship-applications-${dateStr}.csv`);
          link.style.visibility = 'hidden';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          
          toast({ title: "Export Successful", description: "Sponsorship applications exported to CSV." });
      } catch (err) {
          console.error("Export error:", err);
          toast({ title: "Export Failed", description: err.message, variant: "destructive" });
      } finally {
          setExporting(false);
      }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
       <Helmet><title>Sponsorship Applications - Admin</title></Helmet>
       
       <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Sponsorship Applications</h1>
          <Button variant="outline" onClick={fetchData}><RefreshCw className="w-4 h-4 mr-2" /> Refresh</Button>
       </div>

       {/* Error State */}
       {error && (
         <Alert variant="destructive">
           <AlertTriangle className="h-4 w-4" />
           <AlertTitle>Error</AlertTitle>
           <AlertDescription>{error} <Button variant="link" onClick={fetchData} className="text-white underline p-0 h-auto">Retry</Button></AlertDescription>
         </Alert>
       )}

       {/* Stats Row */}
       <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
             <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-gray-500">Pending Reviews</CardTitle></CardHeader>
             <CardContent><div className="text-2xl font-bold text-yellow-600">{stats.pending}</div></CardContent>
          </Card>
          <Card>
             <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-gray-500">Total Approved</CardTitle></CardHeader>
             <CardContent><div className="text-2xl font-bold text-green-600">{stats.approved}</div></CardContent>
          </Card>
           <Card>
             <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-gray-500">Total Rejected</CardTitle></CardHeader>
             <CardContent><div className="text-2xl font-bold text-red-600">{stats.rejected}</div></CardContent>
          </Card>
          <Card>
             <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-gray-500">Monthly Revenue</CardTitle></CardHeader>
             <CardContent><div className="text-2xl font-bold text-primary-custom">${stats.totalMonthlyRevenue}</div></CardContent>
          </Card>
       </div>

       {/* Filters */}
       <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col md:flex-row gap-4 items-end md:items-center">
          <div className="flex-1 w-full">
             <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                <Input 
                   placeholder="Search sponsor name or email..." 
                   className="pl-9" 
                   value={filters.search}
                   onChange={(e) => handleFilterChange('search', e.target.value)}
                />
             </div>
          </div>
          <div className="w-full md:w-48">
             <Select value={filters.status} onValueChange={(val) => handleFilterChange('status', val)}>
                <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
                <SelectContent>
                   <SelectItem value="All">All Statuses</SelectItem>
                   <SelectItem value="Pending">Pending</SelectItem>
                   <SelectItem value="Processing">Processing</SelectItem>
                   <SelectItem value="Approved">Approved</SelectItem>
                   <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
             </Select>
          </div>
          <div className="w-full md:w-48">
             <Select value={filters.sort} onValueChange={(val) => handleFilterChange('sort', val)}>
                <SelectTrigger><SelectValue placeholder="Sort" /></SelectTrigger>
                <SelectContent>
                   <SelectItem value="newest">Newest First</SelectItem>
                   <SelectItem value="oldest">Oldest First</SelectItem>
                </SelectContent>
             </Select>
          </div>
          <Button 
            variant="secondary" 
            onClick={handleExportCSV}
            disabled={exporting}
          >
             {exporting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />} 
             Export
          </Button>
       </div>

       {/* List */}
       <div className="space-y-4">
          {loading ? (
             <div className="space-y-4">
                 {[1,2,3].map(i => (
                     <div key={i} className="h-24 bg-gray-100 rounded-lg animate-pulse" />
                 ))}
             </div>
          ) : applications.length === 0 ? (
              <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                  <p>No applications match your criteria.</p>
              </div>
          ) : (
              applications.map(app => (
                 <ApplicationCard key={app.id} application={app} onClick={handleAppClick} />
              ))
          )}
       </div>

       {/* Detail Modal */}
       <ApplicationDetailModal 
          application={selectedApp} 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onUpdate={fetchData}
       />
    </div>
  );
};

export default SponsorshipApplicationsAdmin;