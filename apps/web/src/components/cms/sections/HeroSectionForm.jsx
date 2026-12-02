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

const HeroSectionForm = () => {
  const [data, setData] = useState({
    heading: '',
    subheading: '',
    background_image_url: '',
    cta_text: '',
    cta_url: '',
    cta_color: '#10b981'
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const notification = useNotification();

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      setLoading(true);
      try {
        const { data: heroData, error } = await supabase.from('programs_hero').select('*').single();
        if (error && error.code !== 'PGRST116') throw error;
        if (heroData && isMounted) setData(heroData);
      } catch (error) {
        console.error("Hero Fetch Error:", error);
        notification.error('Error', 'Failed to load hero section.');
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
        // Remove created_at/updated_at if present to let DB handle them
        delete payload.created_at;
        delete payload.updated_at;

        let error;
        if (!payload.id) {
             const res = await supabase.from('programs_hero').insert([payload]);
             error = res.error;
        } else {
             const res = await supabase.from('programs_hero').update(payload).eq('id', payload.id);
             error = res.error;
        }
        
        if (error) throw error;
        notification.success('Saved', 'Hero section updated successfully.');
    } catch (error) {
        console.error("Hero Save Error:", error);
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
        <h2 className="text-2xl font-bold">Hero Section</h2>
        <Button onClick={handleSave} disabled={saving}>
            {saving ? <Loader2 className="animate-spin mr-2" /> : <Save className="mr-2 w-4 h-4" />}
            Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader><CardTitle>Content</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label>Main Heading</Label>
                    <Input value={data.heading || ''} onChange={(e) => setData({...data, heading: e.target.value})} />
                </div>
                <RichTextEditor 
                    label="Subheading / Description" 
                    value={data.subheading} 
                    onChange={(val) => setData({...data, subheading: val})} 
                />
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Visuals & Actions</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <ImageUploader 
                    label="Background Image" 
                    value={data.background_image_url} 
                    onChange={(url) => setData({...data, background_image_url: url})} 
                    folder="hero"
                />
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>CTA Text</Label>
                        <Input value={data.cta_text || ''} onChange={(e) => setData({...data, cta_text: e.target.value})} />
                    </div>
                     <div className="space-y-2">
                        <Label>CTA URL</Label>
                        <Input value={data.cta_url || ''} onChange={(e) => setData({...data, cta_url: e.target.value})} />
                    </div>
                </div>
                <ColorPicker 
                    label="CTA Button Color" 
                    value={data.cta_color} 
                    onChange={(val) => setData({...data, cta_color: val})} 
                />
            </CardContent>
          </Card>
      </div>

      {/* Preview */}
      <Card className="bg-gray-50 border-dashed">
        <CardHeader><CardTitle className="text-sm text-gray-500">Live Preview</CardTitle></CardHeader>
        <CardContent>
             <div 
                className="relative h-64 w-full rounded-lg overflow-hidden bg-cover bg-center flex items-center justify-center text-center px-4"
                style={{ backgroundImage: `url(${data.background_image_url || 'https://via.placeholder.com/1200x400'})` }}
             >
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative z-10 text-white max-w-2xl">
                    <h1 className="text-3xl font-bold mb-2">{data.heading || 'Your Heading Here'}</h1>
                    <div className="text-lg mb-4 opacity-90" dangerouslySetInnerHTML={{ __html: data.subheading || 'Subheading goes here' }} />
                    {data.cta_text && (
                        <button 
                            className="px-6 py-2 rounded font-bold text-white transition-opacity hover:opacity-90"
                            style={{ backgroundColor: data.cta_color }}
                        >
                            {data.cta_text}
                        </button>
                    )}
                </div>
             </div>
        </CardContent>
      </Card>
    </div>
    </ErrorBoundary>
  );
};

export default HeroSectionForm;