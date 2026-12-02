import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { submitSponsorshipApplication, getChildById, sendSponsorshipConfirmationEmail, sendAdminNotificationEmail } from '@/service/serviceApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { Loader2, Heart, ShieldCheck } from 'lucide-react';

const SponsorshipForm = ({ childId }) => {
  const [child, setChild] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetchingChild, setFetchingChild] = useState(!!childId);
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    sponsor_full_name: '',
    sponsor_email: '',
    sponsor_phone: '',
    sponsor_country: '',
    sponsor_city: '',
    sponsor_address: '',
    sponsor_postal_code: '',
    sponsorship_type: 'Full',
    monthly_amount: '',
    payment_method: '',
    preferred_start_date: '', 
    duration: '1_year',
    special_message: '',
    consent_terms: false,
    consent_newsletter: false
  });

  useEffect(() => {
    if (childId) {
      const fetchChild = async () => {
        try {
          const data = await getChildById(childId);
          setChild(data);
          setFormData(prev => ({ ...prev, monthly_amount: data.monthly_amount || 35 }));
        } catch (err) {
          toast({ variant: "destructive", title: "Error", description: "Failed to load child details." });
        } finally {
          setFetchingChild(false);
        }
      };
      fetchChild();
    } else {
        setFetchingChild(false);
    }
  }, [childId, toast]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.consent_terms) {
        toast({ variant: "destructive", title: "Terms Required", description: "Please accept the terms and conditions." });
        return;
    }

    setLoading(true);
    try {
      // 1. Submit Application
      const response = await submitSponsorshipApplication({ ...formData, child_id: childId });
      
      // 2. Notifications (non-blocking)
      sendSponsorshipConfirmationEmail(
          formData.sponsor_email, 
          formData.sponsor_full_name, 
          response.applicationId, 
          child?.full_name, 
          child?.age, 
          child?.location
      ).catch(err => console.error("Client email failed", err));

      sendAdminNotificationEmail({ 
          sponsor_full_name: formData.sponsor_full_name,
          child_name: child?.full_name || "N/A",
          monthly_amount: formData.monthly_amount,
          id: response.applicationId
      }).catch(err => console.error("Admin email failed", err));

      // 3. Navigate
      navigate('/sponsor-application/confirmation', { 
          state: { applicationId: response.applicationId, sponsorName: formData.sponsor_full_name } 
      });

    } catch (err) {
      console.error(err);
      toast({ variant: "destructive", title: "Submission Failed", description: err.message || "Please try again." });
    } finally {
      setLoading(false);
    }
  };

  if (fetchingChild) return <div className="p-8 flex justify-center"><Loader2 className="animate-spin" /></div>;

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {child && (
        <Card className="bg-primary-custom/5 border-primary-custom/20">
           <CardHeader>
              <CardTitle className="flex items-center gap-2"><Heart className="text-red-500 fill-red-500" /> Sponsoring {child.full_name}</CardTitle>
              <CardDescription>Thank you for choosing to make a difference in {child.location}.</CardDescription>
           </CardHeader>
        </Card>
      )}

      <Card>
        <CardHeader><CardTitle>Sponsor Information</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Full Name *</Label>
            <Input name="sponsor_full_name" value={formData.sponsor_full_name} onChange={handleInputChange} required />
          </div>
          <div className="space-y-2">
            <Label>Email *</Label>
            <Input type="email" name="sponsor_email" value={formData.sponsor_email} onChange={handleInputChange} required />
          </div>
          <div className="space-y-2">
            <Label>Phone</Label>
            <Input name="sponsor_phone" value={formData.sponsor_phone} onChange={handleInputChange} />
          </div>
          <div className="space-y-2">
             <Label>Country</Label>
             <Input name="sponsor_country" value={formData.sponsor_country} onChange={handleInputChange} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Sponsorship Details</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div className="space-y-2">
             <Label>Type *</Label>
             <Select value={formData.sponsorship_type} onValueChange={(val) => handleSelectChange('sponsorship_type', val)}>
                <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                   <SelectItem value="Full">Full Sponsorship</SelectItem>
                   <SelectItem value="Partial">Partial Sponsorship</SelectItem>
                </SelectContent>
             </Select>
           </div>
           <div className="space-y-2">
             <Label>Monthly Amount ($)</Label>
             <Input type="number" name="monthly_amount" value={formData.monthly_amount} onChange={handleInputChange} />
           </div>
           <div className="space-y-2">
              <Label>Payment Method *</Label>
              <Select value={formData.payment_method} onValueChange={(val) => handleSelectChange('payment_method', val)}>
                <SelectTrigger><SelectValue placeholder="Select method" /></SelectTrigger>
                <SelectContent>
                   <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                   <SelectItem value="Paynow">Paynow (Zimbabwe)</SelectItem>
                   <SelectItem value="International">International Wire</SelectItem>
                </SelectContent>
             </Select>
           </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Final Steps</CardTitle></CardHeader>
        <CardContent className="space-y-4">
           <div className="space-y-2">
              <Label>Message to Child (Optional)</Label>
              <Textarea name="special_message" value={formData.special_message} onChange={handleInputChange} />
           </div>
           <div className="flex items-center space-x-2">
             <Checkbox id="terms" checked={formData.consent_terms} onCheckedChange={(c) => handleInputChange({ target: { name: 'consent_terms', type: 'checkbox', checked: c }})} />
             <Label htmlFor="terms">I agree to the Terms and Conditions *</Label>
           </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
         <Button type="submit" size="lg" disabled={loading} className="w-full md:w-auto bg-primary-custom hover:bg-primary-custom/90">
            {loading ? <Loader2 className="mr-2 animate-spin" /> : <ShieldCheck className="mr-2" />}
            Submit Application
         </Button>
      </div>
    </form>
  );
};

export default SponsorshipForm;