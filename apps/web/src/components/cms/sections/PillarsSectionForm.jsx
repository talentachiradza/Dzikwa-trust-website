import React, { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import RichTextEditor from '../RichTextEditor';
import ImageUploader from '../ImageUploader';
import DragReorderList from '../DragReorderList';
import { supabase } from '@/lib/customSupabaseClient';
import { useNotification } from '@/hooks/useNotification';
import { Loader2, Save } from 'lucide-react';
import ErrorBoundary from '../ErrorBoundary';

const PillarsSectionForm = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const notification = useNotification();

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
        setLoading(true);
        try {
            const { data, error } = await supabase.from('programs_pillars').select('*').order('order_position', { ascending: true });
            if (error) throw error;
            if (data && isMounted) setItems(data);
        } catch (error) {
            console.error("Pillars Fetch Error:", error);
            notification.error("Fetch Error", "Failed to load pillars.");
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
        
        const { error } = await supabase.from('programs_pillars').upsert(updates);
        if (error) throw error;

        notification.success('Saved', 'Pillars updated successfully.');
        
        // Refresh to get real IDs for any new items
        const { data } = await supabase.from('programs_pillars').select('*').order('order_position', { ascending: true });
        if (data) setItems(data);

    } catch (error) {
        console.error("Pillars Save Error:", error);
        notification.error('Error', 'Failed to save changes: ' + error.message);
    } finally {
        setSaving(false);
    }
  };

  const handleDelete = async (index) => {
      const itemToDelete = items[index];
      if (itemToDelete.id && !itemToDelete.id.toString().includes('temp')) {
          const { error } = await supabase.from('programs_pillars').delete().eq('id', itemToDelete.id);
          if (error) {
              notification.error("Delete Error", "Failed to delete pillar.");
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
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Strategic Pillars</h2>
        <Button onClick={handleSave} disabled={saving}>
            {saving ? <Loader2 className="animate-spin mr-2" /> : <Save className="mr-2 w-4 h-4" />}
            Save Changes
        </Button>
      </div>

      <DragReorderList 
        items={items}
        itemName="Pillar"
        onReorder={setItems}
        onDelete={handleDelete}
        onAdd={() => setItems([...items, { id: `temp-${Date.now()}`, title: 'New Pillar', description: '', icon_url: '' }])}
        renderItem={(item, index) => (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-1">
                     <ImageUploader 
                        value={item.icon_url} 
                        onChange={(url) => handleUpdateItem(index, 'icon_url', url)} 
                        folder="pillars"
                    />
                </div>
                <div className="md:col-span-3 space-y-3">
                    <Input 
                        placeholder="Pillar Title" 
                        value={item.title || ''} 
                        onChange={(e) => handleUpdateItem(index, 'title', e.target.value)} 
                        className="font-bold"
                    />
                    <RichTextEditor 
                        placeholder="Description"
                        value={item.description}
                        onChange={(val) => handleUpdateItem(index, 'description', val)}
                    />
                </div>
            </div>
        )}
      />
    </div>
    </ErrorBoundary>
  );
};

export default PillarsSectionForm;