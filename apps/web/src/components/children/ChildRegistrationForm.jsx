import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { createChild, updateChild } from '@/service/serviceApi';
import { Loader2, X } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const ChildRegistrationForm = ({ child, onClose, onSuccess }) => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [profilePhotoPreview, setProfilePhotoPreview] = useState(child?.profile_photo_url || null);
  const [additionalPhotos, setAdditionalPhotos] = useState([]);
  
  const [formData, setFormData] = useState({
    full_name: child?.full_name || '',
    date_of_birth: child?.date_of_birth || '',
    age: child?.age || '',
    gender: child?.gender || 'Female',
    location: child?.location || '',
    biography: child?.biography || '',
    current_needs: child?.current_needs || '',
    sponsorship_status: child?.sponsorship_status || 'Available',
    monthly_amount: child?.monthly_amount || '',
    health_info: child?.health_info || '',
    emergency_contact: child?.emergency_contact || { name: '', phone: '', relationship: '' },
    school_details: child?.school_details || { school_name: '', grade: '', performance: '' }
  });

  // Calculate age when date of birth changes
  useEffect(() => {
    if (formData.date_of_birth) {
      const birthDate = new Date(formData.date_of_birth);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      setFormData(prev => ({ ...prev, age }));
    }
  }, [formData.date_of_birth]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNestedChange = (parent, field, value) => {
    setFormData(prev => ({
      ...prev,
      [parent]: { ...prev[parent], [field]: value }
    }));
  };

  const handleProfilePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePhoto(file);
      setProfilePhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleAdditionalPhotosChange = (e) => {
    const files = Array.from(e.target.files);
    setAdditionalPhotos(prev => [...prev, ...files]);
  };

  const removeAdditionalPhoto = (index) => {
    setAdditionalPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (child) {
        await updateChild(child.id, formData, profilePhoto);
        toast({ title: "Success", description: "Child profile updated successfully." });
      } else {
        await createChild(formData, profilePhoto, additionalPhotos);
        toast({ title: "Success", description: "New child registered successfully." });
      }
      if (onSuccess) onSuccess();
      if (onClose) onClose();
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: error.message || "Operation failed", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-h-[80vh] overflow-y-auto px-2 py-2">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Full Name *</Label>
          <Input name="full_name" value={formData.full_name} onChange={handleChange} required />
        </div>
        <div className="space-y-2">
          <Label>Date of Birth</Label>
          <Input type="date" name="date_of_birth" value={formData.date_of_birth} onChange={handleChange} />
        </div>
        <div className="space-y-2">
          <Label>Age (Auto)</Label>
          <Input name="age" value={formData.age} readOnly className="bg-gray-50" />
        </div>
        <div className="space-y-2">
          <Label>Gender</Label>
          <Select value={formData.gender} onValueChange={(val) => setFormData(p => ({...p, gender: val}))}>
            <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Female">Female</SelectItem>
              <SelectItem value="Male">Male</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Location</Label>
          <Input name="location" value={formData.location} onChange={handleChange} />
        </div>
        <div className="space-y-2">
          <Label>Status</Label>
          <Select value={formData.sponsorship_status} onValueChange={(val) => setFormData(p => ({...p, sponsorship_status: val}))}>
            <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Available">Available</SelectItem>
              <SelectItem value="Sponsored">Sponsored</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Monthly Amount ($)</Label>
          <Input type="number" name="monthly_amount" value={formData.monthly_amount} onChange={handleChange} />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Biography</Label>
        <Textarea name="biography" value={formData.biography} onChange={handleChange} rows={4} />
      </div>

      {/* Emergency Contact */}
      <div className="border p-4 rounded-md space-y-4">
        <h3 className="font-semibold text-sm uppercase tracking-wide">Emergency Contact</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <Input placeholder="Name" value={formData.emergency_contact.name} onChange={(e) => handleNestedChange('emergency_contact', 'name', e.target.value)} />
            <Input placeholder="Phone" value={formData.emergency_contact.phone} onChange={(e) => handleNestedChange('emergency_contact', 'phone', e.target.value)} />
            <Input placeholder="Relationship" value={formData.emergency_contact.relationship} onChange={(e) => handleNestedChange('emergency_contact', 'relationship', e.target.value)} />
        </div>
      </div>

      {/* Profile Photo */}
      <div className="space-y-2">
        <Label>Profile Photo</Label>
        <div className="flex items-center gap-4 mt-2">
          {profilePhotoPreview && (
            <img src={profilePhotoPreview} alt="Preview" className="w-16 h-16 object-cover rounded-full border shadow-sm" />
          )}
          <Input type="file" accept="image/*" onChange={handleProfilePhotoChange} />
        </div>
      </div>

      {/* Additional Photos */}
      <div className="space-y-2">
         <Label>Gallery Photos</Label>
         <Input type="file" multiple accept="image/*" onChange={handleAdditionalPhotosChange} />
         {additionalPhotos.length > 0 && (
           <div className="flex gap-2 mt-2 overflow-x-auto p-1">
              {additionalPhotos.map((file, idx) => (
                <div key={idx} className="relative flex-shrink-0">
                  <img src={URL.createObjectURL(file)} alt="Preview" className="w-14 h-14 object-cover rounded border" />
                  <button type="button" onClick={() => removeAdditionalPhoto(idx)} className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5"><X className="w-3 h-3" /></button>
                </div>
              ))}
           </div>
         )}
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
        <Button type="submit" disabled={loading}>
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {child ? 'Update Child' : 'Register Child'}
        </Button>
      </div>
    </form>
  );
};

export default ChildRegistrationForm;