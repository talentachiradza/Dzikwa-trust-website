import React, { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import RichTextEditor from '../RichTextEditor';
import ImageUploader from '../ImageUploader';
import DragReorderList from '../DragReorderList';
import { supabase } from '@/lib/customSupabaseClient';
import { useNotification } from '@/hooks/useNotification';
import { Loader2, Save, Users, ExternalLink } from 'lucide-react';
import ErrorBoundary from '../ErrorBoundary';

const InvolvementSectionForm = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const notification = useNotification();

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      setLoading(true);
      try {
          const { data, error } = await supabase.from('programs_involvement').select('*').order('order_position', { ascending: true });
          if (error) throw error;
          if (data && isMounted) setItems(data);
      } catch (error) {
          console.error("Involvement Fetch Error:", error);
          notification.error("Fetch Error", "Failed to load involvement items.");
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
        const updates = items.map((item, index) => {
             const payload = { ...item, order_position: index };
             if (payload.id && payload.id.toString().includes('temp')) {
                delete payload.id;
             }
             delete payload.created_at;
             delete payload.updated_at;
             return payload;
        });
        
        const { error } = await supabase.from('programs_involvement').upsert(updates);
        if (error) throw error;

        notification.success('Saved', 'Involvement section updated.');
        
        // Refresh
        const { data } = await supabase.from('programs_involvement').select('*').order('order_position', { ascending: true });
        if (data) setItems(data);

    } catch (error) {
        console.error("Involvement Save Error:", error);
        notification.error('Error', 'Failed to save changes: ' + error.message);
    } finally {
        setSaving(false);
    }
  };

  const handleDelete = async (index) => {
      const itemToDelete = items[index];
      if (itemToDelete.id && !itemToDelete.id.toString().includes('temp')) {
          const { error } = await supabase.from('programs_involvement').delete().eq('id', itemToDelete.id);
          if (error) {
             notification.error('Delete Error', 'Failed to delete item');
             return;
          }
      }
      const newItems = [...items];
      newItems.splice(index, 1);
      setItems(newItems);
  };

  const handleUpdateItem = (index, field, value) => {
      const newItems = [...items];
      newItems[index] = { ...newItems[index], [field]: value };
      setItems(newItems);
  };

  if (loading) return <div className="p-8 flex justify-center"><Loader2 className="animate-spin" /></div>;

  return (
    <ErrorBoundary>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold flex items-center">
              <Users className="mr-2 w-6 h-6 text-primary-custom" />
              Get Involved Opportunities
          </h2>
          <Button onClick={handleSave} disabled={saving}>
              {saving ? <Loader2 className="animate-spin mr-2" /> : <Save className="mr-2 w-4 h-4" />}
              Save Changes
          </Button>
        </div>

        <DragReorderList 
            items={items}
            itemName="Card"
            onReorder={setItems}
            onDelete={handleDelete}
            onAdd={() => setItems([...items, { id: `temp-${Date.now()}`, title: 'New Opportunity', description: '', icon_url: '', learn_more_url: '' }])}
            renderItem={(item, index) => (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     <div className="md:col-span-1">
                          <ImageUploader 
                              value={item.icon_url} 
                              onChange={(url) => handleUpdateItem(index, 'icon_url', url)}
                              label="Icon Image"
                              folder="involvement"
                          />
                     </div>
                     <div className="md:col-span-2 space-y-3">
                          <div className="space-y-2">
                             <Label>Card Title</Label>
                             <Input 
                                value={item.title || ''} 
                                onChange={(e) => handleUpdateItem(index, 'title', e.target.value)} 
                             />
                          </div>
                          <RichTextEditor 
                              label="Description"
                              value={item.description}
                              onChange={(val) => handleUpdateItem(index, 'description', val)}
                              className="min-h-[100px]"
                          />
                          <div className="space-y-2">
                             <Label className="flex items-center"><ExternalLink className="w-3 h-3 mr-1" /> CTA Link URL</Label>
                             <Input 
                                value={item.learn_more_url || ''} 
                                onChange={(e) => handleUpdateItem(index, 'learn_more_url', e.target.value)} 
                                placeholder="/volunteer"
                             />
                          </div>
                     </div>
                </div>
            )}
        />
      </div>

      <div className="lg:col-span-1">
          <Card className="sticky top-24 bg-gray-50/50">
              <CardHeader><CardTitle className="text-sm text-gray-500">Preview</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                  {items.map((item, idx) => (
                      <div key={idx} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center">
                          {item.icon_url ? (
                              <img src={item.icon_url} alt="icon" className="w-12 h-12 mb-3 object-contain" />
                          ) : (
                              <div className="w-12 h-12 bg-gray-100 rounded-full mb-3 flex items-center justify-center text-xs">Icon</div>
                          )}
                          <h4 className="font-bold text-lg mb-2">{item.title || 'Title'}</h4>
                          <div className="text-sm text-gray-600 mb-4 line-clamp-3" dangerouslySetInnerHTML={{__html: item.description || ''}}></div>
                          <span className="text-primary-custom font-semibold text-sm hover:underline">Learn More &rarr;</span>
                      </div>
                  ))}
                  {items.length === 0 && <p className="text-xs text-gray-400 italic text-center">No cards added.</p>}
              </CardContent>
          </Card>
      </div>
    </div>
    </ErrorBoundary>
  );
};

export default InvolvementSectionForm;