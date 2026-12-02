import React, { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import RichTextEditor from '../RichTextEditor';
import ImageUploader from '../ImageUploader';
import ColorPicker from '../ColorPicker';
import DragReorderList from '../DragReorderList';
import HelpTooltip from '../HelpTooltip';
import { supabase } from '@/lib/customSupabaseClient';
import { useNotification } from '@/hooks/useNotification';
import { Loader2, Save, Award } from 'lucide-react';
import ErrorBoundary from '../ErrorBoundary';

const CertificationSectionForm = () => {
  const [data, setData] = useState({
    title: '',
    description: '',
    bg_color: '#ffffff',
    images: [] // Array of {url: string}
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const notification = useNotification();

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
        setLoading(true);
        try {
            // CHANGED: Use limit(1) instead of single() to avoid 406/PGRST116 on 0 rows
            const { data: rows, error } = await supabase
                .from('programs_certifications')
                .select('*')
                .limit(1);
            
            if (error) throw error;

            if (isMounted) {
                if (rows && rows.length > 0) {
                    const certData = rows[0];
                    // Ensure images is an array
                    const images = Array.isArray(certData.images) ? certData.images : [];
                    setData({...certData, images});
                } else {
                    // No data exists, keep defaults. 
                    // This handles the "initialization" by preparing the form for a fresh insert.
                    console.log("No certification data found, initializing with defaults.");
                }
            }
        } catch (error) {
             console.error("Cert Fetch Error:", error);
             notification.error("Fetch Error", "Failed to load certification data.");
        } finally {
            if (isMounted) setLoading(false);
        }
    };
    fetchData();
    return () => { isMounted = false; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    try {
        const payload = { ...data };
        delete payload.created_at;
        delete payload.updated_at;

        // Check if we have an ID to update, otherwise insert
        // We also double-check existence to prevent race conditions or duplicates
        let recordId = payload.id;

        if (!recordId) {
             const { data: existing } = await supabase.from('programs_certifications').select('id').limit(1);
             if (existing && existing.length > 0) {
                 recordId = existing[0].id;
             }
        }

        if (!recordId) {
             // Insert new record
             const { error } = await supabase.from('programs_certifications').insert([payload]);
             if (error) throw error;
        } else {
             // Update existing record
             const { error } = await supabase.from('programs_certifications').update(payload).eq('id', recordId);
             if (error) throw error;
        }
        
        // Refresh data to ensure we have the ID and latest state
        const { data: refreshed } = await supabase.from('programs_certifications').select('*').limit(1);
        if (refreshed && refreshed.length > 0) {
             const certData = refreshed[0];
             const images = Array.isArray(certData.images) ? certData.images : [];
             setData({...certData, images});
        }

        notification.success('Saved', 'Certifications section updated.');
    } catch (error) {
        console.error("Cert Save Error:", error);
        notification.error('Error', 'Failed to save changes: ' + error.message);
    } finally {
        setSaving(false);
    }
  };

  const addImage = () => {
      setData(prev => ({ ...prev, images: [...prev.images, { url: '' }] }));
  };

  const removeImage = (index) => {
      const newImages = [...data.images];
      newImages.splice(index, 1);
      setData(prev => ({ ...prev, images: newImages }));
  };

  const updateImage = (index, url) => {
      const newImages = [...data.images];
      newImages[index] = { ...newImages[index], url };
      setData(prev => ({ ...prev, images: newImages }));
  };
  
  // Reorder for images manually since DragReorderList expects standardized items with IDs
  // We'll wrap images in DragReorderList locally, adding temporary IDs if missing
  const imageList = data.images.map((img, idx) => ({ 
      id: img.id || `img-${idx}-${Date.now()}`, 
      ...img 
  }));
  
  const handleReorderImages = (newItems) => {
       // Convert back to simple array structure
       const cleanImages = newItems.map(item => ({ url: item.url }));
       setData(prev => ({ ...prev, images: cleanImages }));
  };

  if (loading) return <div className="p-8 flex justify-center"><Loader2 className="animate-spin" /></div>;

  return (
    <ErrorBoundary>
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold flex items-center">
            <Award className="mr-2 w-6 h-6 text-primary-custom" />
            Certifications & Accreditations
        </h2>
        <Button onClick={handleSave} disabled={saving}>
            {saving ? <Loader2 className="animate-spin mr-2" /> : <Save className="mr-2 w-4 h-4" />}
            Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader><CardTitle>Section Content</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label className="flex items-center">Section Title <HelpTooltip text="Title displayed above the certificates." /></Label>
                    <Input value={data.title || ''} onChange={(e) => setData({...data, title: e.target.value})} />
                </div>
                <RichTextEditor 
                    label="Description" 
                    value={data.description} 
                    onChange={(val) => setData({...data, description: val})} 
                />
                <ColorPicker 
                    label="Background Color" 
                    value={data.bg_color} 
                    onChange={(val) => setData({...data, bg_color: val})} 
                />
            </CardContent>
          </Card>

          <Card>
              <CardHeader><CardTitle>Certificate Images</CardTitle></CardHeader>
              <CardContent>
                 <DragReorderList 
                    items={imageList}
                    itemName="Certificate"
                    onReorder={handleReorderImages}
                    onDelete={removeImage}
                    onAdd={addImage}
                    renderItem={(item, index) => (
                         <div className="flex items-center gap-4">
                            <ImageUploader 
                                value={item.url} 
                                onChange={(url) => updateImage(index, url)}
                                folder="certifications"
                            />
                            {item.url && (
                                <div className="text-xs text-green-600 font-medium">Uploaded</div>
                            )}
                         </div>
                    )}
                 />
              </CardContent>
          </Card>
      </div>
      
      {/* Visual Preview */}
      <Card className="border-dashed bg-gray-50">
          <CardHeader><CardTitle className="text-sm text-gray-500">Section Preview</CardTitle></CardHeader>
          <CardContent>
              <div className="p-8 rounded-lg text-center transition-colors" style={{ backgroundColor: data.bg_color }}>
                  <h3 className="text-2xl font-bold mb-3">{data.title || 'Our Certifications'}</h3>
                  <div className="max-w-2xl mx-auto mb-8 text-gray-700" dangerouslySetInnerHTML={{__html: data.description || 'Description...'}}></div>
                  
                  <div className="flex flex-wrap justify-center gap-6">
                      {data.images.map((img, idx) => (
                           img.url ? (
                               <img key={idx} src={img.url} alt={`Cert ${idx}`} className="h-20 object-contain bg-white p-2 rounded shadow-sm" />
                           ) : (
                               <div key={idx} className="h-20 w-32 bg-gray-200 animate-pulse rounded"></div>
                           )
                      ))}
                      {data.images.length === 0 && <span className="text-gray-400">No certificates added.</span>}
                  </div>
              </div>
          </CardContent>
      </Card>
    </div>
    </ErrorBoundary>
  );
};

export default CertificationSectionForm;