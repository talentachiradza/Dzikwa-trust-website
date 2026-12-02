import React, { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import RichTextEditor from '../RichTextEditor';
import ImageUploader from '../ImageUploader';
import ColorPicker from '../ColorPicker';
import { supabase } from '@/lib/customSupabaseClient';
import { useNotification } from '@/hooks/useNotification';
import { Loader2, Save } from 'lucide-react';
import ErrorBoundary from '../ErrorBoundary';

const VisionSectionForm = () => {
  const [data, setData] = useState({
    title: '',
    description: '',
    side_image_url: '',
    bg_color: '#f9fafb'
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const notification = useNotification();

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      setLoading(true);
      try {
        const { data: visionData, error } = await supabase.from('programs_vision').select('*').single();
        if (error && error.code !== 'PGRST116') throw error;
        if (visionData && isMounted) setData(visionData);
      } catch (error) {
         console.error("Vision Fetch Error:", error);
         notification.error('Error', 'Failed to load vision section.');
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

        let error;
        if (!payload.id) {
             const res = await supabase.from('programs_vision').insert([payload]);
             error = res.error;
        } else {
             const res = await supabase.from('programs_vision').update(payload).eq('id', payload.id);
             error = res.error;
        }

        if (error) throw error;
        notification.success('Saved', 'Vision section updated successfully.');
    } catch (error) {
        console.error(error);
        notification.error('Error', 'Failed to save changes: ' + error.message);
    } finally {
        setSaving(false);
    }
  };

  if (loading) return <div className="p-8 flex justify-center"><Loader2 className="animate-spin" /></div>;

  return (
    <ErrorBoundary>
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Vision Section</h2>
        <Button onClick={handleSave} disabled={saving}>
            {saving ? <Loader2 className="animate-spin mr-2" /> : <Save className="mr-2 w-4 h-4" />}
            Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="space-y-4 pt-6">
                <div className="space-y-2">
                    <Label>Section Title</Label>
                    <Input value={data.title || ''} onChange={(e) => setData({...data, title: e.target.value})} />
                </div>
                <RichTextEditor 
                    label="Description / Content" 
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
            <CardContent className="space-y-4 pt-6">
                <ImageUploader 
                    label="Side Image" 
                    value={data.side_image_url} 
                    onChange={(url) => setData({...data, side_image_url: url})} 
                    folder="vision"
                />
            </CardContent>
          </Card>
      </div>
    </div>
    </ErrorBoundary>
  );
};

export default VisionSectionForm;