import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { updateSponsorshipStatus, sendApprovalEmail, sendRejectionEmail, sendSponsorshipConfirmationEmail, updateChild } from '@/service/serviceApi';
import { useToast } from '@/components/ui/use-toast';
import { Loader2, Mail, Printer, Save, CheckCircle, XCircle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const ApplicationDetailModal = ({ application, isOpen, onClose, onUpdate }) => {
  const [status, setStatus] = useState(application?.application_status || 'Pending');
  const [notes, setNotes] = useState(application?.admin_notes || '');
  const [loading, setLoading] = useState(false);
  const [emailSending, setEmailSending] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  // Reset local state when application changes
  React.useEffect(() => {
    if (application) {
        setStatus(application.application_status || 'Pending');
        setNotes(application.admin_notes || '');
    }
  }, [application]);

  if (!application) return null;

  const handleSave = async () => {
    setLoading(true);
    try {
        await updateSponsorshipStatus(application.id, status, notes);
        
        // Automated Email Logic based on Status Change
        if (status === 'Approved' && application.application_status !== 'Approved') {
            await handleApprove();
        } else if (status === 'Rejected' && application.application_status !== 'Rejected') {
            await handleReject();
        }

        toast({ title: "Updated", description: "Application status updated successfully." });
        onUpdate(); 
        onClose();
    } catch (error) {
        console.error(error);
        toast({ variant: "destructive", title: "Error", description: "Failed to update status." });
    } finally {
        setLoading(false);
    }
  };

  const handleApprove = async () => {
     try {
        setEmailSending(true);
        // 1. Send Email
        const paymentInstructions = "Please make a transfer to:\nAccount Name: Dzikwa Trust\nBank: Standard Chartered\nAcc No: 123456789\nRef: " + application.sponsor_full_name;
        
        await sendApprovalEmail(
            application.sponsor_email, 
            application.sponsor_full_name, 
            application.children?.full_name, 
            paymentInstructions
        );
        
        // 2. Update Child Record
        if (application.child_id) {
            await updateChild(application.child_id, { 
                sponsorship_status: 'Sponsored',
                monthly_amount: application.monthly_amount
            }, null);
        }

        toast({ title: "Email Sent", description: "Approval email sent to sponsor." });
     } catch (e) {
        console.error("Approval flow error:", e);
        toast({ variant: "destructive", title: "Email Warning", description: "Status updated but email failed to send." });
     } finally {
        setEmailSending(false);
     }
  };

  const handleReject = async () => {
     try {
        setEmailSending(true);
        await sendRejectionEmail(
            application.sponsor_email,
            application.sponsor_full_name,
            notes || "Administrative decision regarding sponsorship availability."
        );
        toast({ title: "Email Sent", description: "Rejection email sent to sponsor." });
     } catch (e) {
        console.error("Rejection email error:", e);
        toast({ variant: "destructive", title: "Email Warning", description: "Status updated but email failed to send." });
     } finally {
        setEmailSending(false);
     }
  };

  const handleManualResend = async () => {
      if (!confirm("Are you sure you want to resend the status email?")) return;
      
      setEmailSending(true);
      try {
          if (status === 'Approved') {
               const paymentInstructions = "Please make a transfer to:\nAccount Name: Dzikwa Trust\nBank: Standard Chartered\nAcc No: 123456789\nRef: " + application.sponsor_full_name;
               await sendApprovalEmail(application.sponsor_email, application.sponsor_full_name, application.children?.full_name, paymentInstructions);
          } else if (status === 'Rejected') {
               await sendRejectionEmail(application.sponsor_email, application.sponsor_full_name, notes || "See notes.");
          } else {
               await sendSponsorshipConfirmationEmail(application.sponsor_email, application.sponsor_full_name, application.id, application.children?.full_name, null, null);
          }
          toast({ title: "Sent", description: "Email resent successfully." });
      } catch (e) {
          toast({ variant: "destructive", title: "Error", description: "Failed to resend email." });
      } finally {
          setEmailSending(false);
      }
  };

  const handlePrint = () => {
      window.print();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
         
         <div id="print-section">
             {/* Print-only Header */}
             <div className="hidden print:block mb-8 text-center border-b pb-4">
                 <h1 className="text-3xl font-bold mb-2">Dzikwa Trust - Sponsorship Application</h1>
                 <p className="text-sm text-gray-500">
                     Application ID: {application.id} <br/>
                     Date Submitted: {new Date(application.submitted_at).toLocaleString()} <br/>
                     Current Status: {application.application_status}
                 </p>
             </div>

             <DialogHeader className="no-print">
                <DialogTitle className="text-2xl">Application Details</DialogTitle>
                <DialogDescription>ID: {application.id}</DialogDescription>
             </DialogHeader>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4 break-inside-avoid">
                {/* Sponsor Info */}
                <div className="space-y-4">
                   <h3 className="font-bold text-lg border-b pb-2">Sponsor Information</h3>
                   <div className="grid grid-cols-2 gap-2 text-sm">
                      <span className="font-semibold">Name:</span> <span>{application.sponsor_full_name}</span>
                      <span className="font-semibold">Email:</span> <span>{application.sponsor_email}</span>
                      <span className="font-semibold">Phone:</span> <span>{application.sponsor_phone || 'N/A'}</span>
                      <span className="font-semibold">Country:</span> <span>{application.sponsor_country || 'N/A'}</span>
                      <span className="font-semibold">City:</span> <span>{application.sponsor_city || 'N/A'}</span>
                      <span className="font-semibold">Postal Code:</span> <span>{application.sponsor_postal_code || 'N/A'}</span>
                   </div>
                   <div className="text-sm">
                       <span className="font-semibold block mb-1">Address:</span>
                       <p className="bg-gray-50 p-2 rounded">{application.sponsor_address || 'N/A'}</p>
                   </div>
                </div>

                {/* Sponsorship Info */}
                <div className="space-y-4">
                   <h3 className="font-bold text-lg border-b pb-2">Sponsorship Details</h3>
                   <div className="grid grid-cols-2 gap-2 text-sm">
                      <span className="font-semibold">Type:</span> <span>{application.sponsorship_type}</span>
                      <span className="font-semibold">Amount:</span> <span>${application.monthly_amount}</span>
                      <span className="font-semibold">Payment Method:</span> <span>{application.payment_method || 'N/A'}</span>
                      <span className="font-semibold">Frequency:</span> <span>{application.billing_frequency || 'Monthly'}</span>
                      <span className="font-semibold">Duration:</span> <span>{application.duration || 'N/A'}</span>
                      <span className="font-semibold">Start Date:</span> <span>{application.preferred_start_date ? new Date(application.preferred_start_date).toLocaleDateString() : 'N/A'}</span>
                      <span className="font-semibold">Child:</span> <span className="text-primary-custom font-medium">{application.children?.full_name || 'N/A'}</span>
                   </div>
                </div>
             </div>

             <div className="grid grid-cols-1 gap-6 py-4 break-inside-avoid">
                 <div className="space-y-4">
                     <h3 className="font-bold text-lg border-b pb-2">Additional Information</h3>
                     <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                        <span className="font-semibold">How Heard About Us:</span> <span>{application.how_heard_about_us || 'N/A'}</span>
                        <span className="font-semibold">Receive Updates:</span> <span>{application.receive_updates || 'N/A'}</span>
                     </div>
                     <div className="text-sm mb-4">
                         <span className="font-semibold block mb-1">Special Message for Child:</span>
                         <p className="bg-gray-50 p-2 rounded italic">"{application.special_message || 'No message'}"</p>
                     </div>
                     <div className="text-sm mb-4">
                         <span className="font-semibold block mb-1">Additional Comments:</span>
                         <p className="bg-gray-50 p-2 rounded">{application.additional_comments || 'None'}</p>
                     </div>
                     <div className="grid grid-cols-1 gap-1 text-sm mt-4 p-4 border rounded bg-gray-50">
                        <span className="font-semibold mb-2 block border-b pb-1">Consents & Agreements:</span>
                        <div>{application.consent_terms ? <CheckCircle className="inline w-4 h-4 text-green-600 mr-1"/> : <XCircle className="inline w-4 h-4 text-red-600 mr-1"/>} Terms and Conditions</div>
                        <div>{application.consent_communications ? <CheckCircle className="inline w-4 h-4 text-green-600 mr-1"/> : <XCircle className="inline w-4 h-4 text-red-600 mr-1"/>} Communication Consent</div>
                        <div>{application.consent_newsletter ? <CheckCircle className="inline w-4 h-4 text-green-600 mr-1"/> : <XCircle className="inline w-4 h-4 text-red-600 mr-1"/>} Newsletter Subscription</div>
                     </div>
                 </div>
             </div>
         </div>
         
         <Separator className="no-print" />
         
         {/* Admin Action Section */}
         <div className="space-y-4 pt-4 bg-gray-50 p-4 rounded-lg no-print">
            <h3 className="font-bold text-gray-900">Admin Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Status</Label>
                    <Select value={status} onValueChange={setStatus}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Pending">Pending</SelectItem>
                            <SelectItem value="Processing">Processing</SelectItem>
                            <SelectItem value="Approved">Approved</SelectItem>
                            <SelectItem value="Rejected">Rejected</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label>Admin Notes</Label>
                    <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Internal notes (included in rejection email)..." />
                </div>
            </div>
            
            <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" onClick={handleManualResend} disabled={emailSending}>
                    {emailSending ? <Loader2 className="w-4 h-4 mr-1 animate-spin" /> : <Mail className="w-4 h-4 mr-1" />} 
                    Resend Email
                </Button>
                <Button variant="outline" size="sm" onClick={handlePrint}><Printer className="w-4 h-4 mr-1" /> Print</Button>
            </div>
         </div>

         <DialogFooter className="gap-2 sm:gap-0 no-print">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button onClick={handleSave} disabled={loading || emailSending} className="bg-primary-custom hover:bg-primary-hover">
                {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <><Save className="w-4 h-4 mr-2" /> Save & Update</>}
            </Button>
         </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ApplicationDetailModal;