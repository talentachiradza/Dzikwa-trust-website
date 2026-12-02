import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  AlertDialog, 
  AlertDialogContent, 
  AlertDialogHeader, 
  AlertDialogTitle, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogCancel 
} from '@/components/ui/alert-dialog';
import { getChildren } from '@/service/serviceApi';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { Plus, Search, Edit, Trash2, RefreshCw, Download, Loader2 } from 'lucide-react';
import ChildRegistrationForm from '@/components/children/ChildRegistrationForm';
import { Badge } from '@/components/ui/badge';
import BackButton from '@/components/ui/BackButton';

const ChildrenManagementPage = () => {
  const { toast } = useToast();
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedChild, setSelectedChild] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Delete flow state
  const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, child: null, appCount: 0 });
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchChildren = async () => {
    setLoading(true);
    try {
      const filters = { search };
      if (statusFilter !== 'All') filters.status = statusFilter;
      
      const { data, count } = await getChildren(filters, { page, limit: 10 });
      setChildren(data);
      setTotalPages(Math.ceil(count / 10));
    } catch (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChildren();
  }, [page, search, statusFilter]);

  const initiateDelete = async (child) => {
    try {
      // 1. Fetch sponsorship applications count
      const { count, error } = await supabase
        .from('sponsorship_applications')
        .select('id', { count: 'exact', head: true })
        .eq('child_id', child.id);

      if (error) throw error;

      // 2. Open confirmation dialog
      setDeleteDialog({
        isOpen: true,
        child,
        appCount: count || 0
      });
    } catch (error) {
      console.error("Error checking sponsorship applications:", error);
      toast({
        title: "Error",
        description: "Failed to check child records. Please try again.",
        variant: "destructive"
      });
    }
  };

  const confirmDelete = async () => {
    const childId = deleteDialog.child?.id;
    if (!childId) return;

    setIsDeleting(true);
    try {
      // 3. Cascade delete implementation
      if (deleteDialog.appCount > 0) {
        // First delete all sponsorship_applications
        const { error: appDeleteError } = await supabase
          .from('sponsorship_applications')
          .delete()
          .eq('child_id', childId);
          
        if (appDeleteError) throw appDeleteError;
      }

      // Then delete child photos if any (required before child deletion due to FK)
      const { error: photoDeleteError } = await supabase
        .from('child_photos')
        .delete()
        .eq('child_id', childId);

      if (photoDeleteError) throw photoDeleteError;

      // Finally delete the child record
      const { error: childDeleteError } = await supabase
        .from('children')
        .delete()
        .eq('id', childId);

      if (childDeleteError) throw childDeleteError;

      // 5. Success feedback
      toast({ title: "Success", description: "Child record deleted successfully." });
      fetchChildren();
    } catch (error) {
      // 4. Error handling
      console.error("Delete child error:", error);
      toast({ 
        title: "Deletion Failed", 
        description: "Failed to delete child. Please try again or contact support.", 
        variant: "destructive" 
      });
    } finally {
      setIsDeleting(false);
      setDeleteDialog({ isOpen: false, child: null, appCount: 0 });
    }
  };

  const exportCSV = () => {
     toast({ title: "Export", description: "Exporting to CSV..." });
  };

  return (
    <>
      <Helmet>
        <title>Children Management - Admin</title>
      </Helmet>
      
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex justify-between items-center">
             <div className="flex items-center gap-4">
                <BackButton to="/admin" label="Back to Dashboard" />
                <h1 className="text-3xl font-bold text-gray-900">Children Management</h1>
             </div>
             <div className="flex gap-2">
               <Button variant="outline" onClick={exportCSV}><Download className="mr-2 w-4 h-4" /> Export CSV</Button>
               <Button onClick={() => { setSelectedChild(null); setIsFormOpen(true); }}>
                 <Plus className="mr-2 w-4 h-4" /> Register New Child
               </Button>
             </div>
          </div>

          <Card>
            <CardHeader>
              <div className="flex flex-col md:flex-row gap-4 justify-between">
                <div className="relative w-full md:w-96">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                   <Input 
                      placeholder="Search by name or location..." 
                      className="pl-10"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                   />
                </div>
                <div className="flex gap-2">
                   <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Statuses</SelectItem>
                        <SelectItem value="Available">Available</SelectItem>
                        <SelectItem value="Sponsored">Sponsored</SelectItem>
                        <SelectItem value="Pending">Pending</SelectItem>
                      </SelectContent>
                   </Select>
                   <Button variant="ghost" size="icon" onClick={fetchChildren}><RefreshCw className="w-4 h-4" /></Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Photo</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Age / Gender</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loading ? (
                       <TableRow><TableCell colSpan={6} className="text-center py-10">Loading...</TableCell></TableRow>
                    ) : children.length === 0 ? (
                       <TableRow><TableCell colSpan={6} className="text-center py-10">No records found.</TableCell></TableRow>
                    ) : (
                      children.map((child) => (
                        <TableRow key={child.id}>
                          <TableCell>
                             <img src={child.profile_photo_url || "https://placehold.co/40x40"} alt="" className="w-10 h-10 rounded-full object-cover" />
                          </TableCell>
                          <TableCell className="font-medium">{child.full_name}</TableCell>
                          <TableCell>{child.age} / {child.gender}</TableCell>
                          <TableCell>{child.location}</TableCell>
                          <TableCell>
                             <Badge className={
                                child.sponsorship_status === 'Available' ? 'bg-primary-custom text-white' :
                                child.sponsorship_status === 'Sponsored' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'
                             }>
                                {child.sponsorship_status}
                             </Badge>
                          </TableCell>
                          <TableCell className="text-right space-x-2">
                             <Button variant="ghost" size="sm" onClick={() => { setSelectedChild(child); setIsFormOpen(true); }}><Edit className="w-4 h-4" /></Button>
                             {/* 7. Update delete button handler */}
                             <Button variant="ghost" size="sm" onClick={() => initiateDelete(child)} className="text-red-500 hover:text-red-700 hover:bg-red-50"><Trash2 className="w-4 h-4" /></Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              <div className="flex justify-end gap-2 mt-4">
                 <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</Button>
                 <span className="flex items-center text-sm">Page {page} of {totalPages || 1}</span>
                 <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>Next</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 6. Confirmation Dialog */}
      <AlertDialog 
        open={deleteDialog.isOpen} 
        onOpenChange={(open) => {
          if (!isDeleting) setDeleteDialog(prev => ({ ...prev, isOpen: open }))
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Child Record</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-2 mt-2">
                <p>Are you sure you want to delete the record for <strong className="text-foreground">{deleteDialog.child?.full_name}</strong>?</p>
                
                {deleteDialog.appCount > 0 ? (
                  <div className="p-3 bg-red-50 text-red-800 border border-red-200 rounded-md">
                    <p className="font-semibold mb-1">Warning: Associated Records Found</p>
                    <p>This child has {deleteDialog.appCount} sponsorship application(s). Deleting will remove all associated records. Continue?</p>
                  </div>
                ) : (
                  <p>This action cannot be undone and will permanently remove the child's data from our servers.</p>
                )}
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <Button 
              variant="destructive" 
              onClick={confirmDelete} 
              disabled={isDeleting}
            >
              {isDeleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                'Delete'
              )}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selectedChild ? 'Edit Child Profile' : 'Register New Child'}</DialogTitle>
          </DialogHeader>
          <ChildRegistrationForm 
            child={selectedChild} 
            onClose={() => setIsFormOpen(false)} 
            onSuccess={fetchChildren} 
          />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ChildrenManagementPage;