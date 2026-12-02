import React, { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import RichTextEditor from '../RichTextEditor';
import DragReorderList from '../DragReorderList';
import HelpTooltip from '../HelpTooltip';
import { supabase } from '@/lib/customSupabaseClient';
import { useNotification } from '@/hooks/useNotification';
import { Loader2, Save, CalendarClock } from 'lucide-react';
import ErrorBoundary from '../ErrorBoundary';

const TimelineSectionForm = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const notification = useNotification();

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase.from('programs_timeline').select('*').order('order_position', { ascending: true });
        if (error) throw error;
        if (data && isMounted) setItems(data);
      } catch (error) {
        console.error("Timeline Fetch Error:", error);
        notification.error("Fetch Error", "Failed to load timeline events.");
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
        
        const { error } = await supabase.from('programs_timeline').upsert(updates);
        if (error) throw error;

        notification.success('Saved', 'Timeline updated successfully.');
        
        // Refresh
        const { data } = await supabase.from('programs_timeline').select('*').order('order_position', { ascending: true });
        if (data) setItems(data);
    } catch (error) {
        console.error(error);
        notification.error('Error', 'Failed to save changes: ' + error.message);
    } finally {
        setSaving(false);
    }
  };

  const handleDelete = async (index) => {
      const itemToDelete = items[index];
      if (itemToDelete.id && !itemToDelete.id.toString().includes('temp')) {
          const { error } = await supabase.from('programs_timeline').delete().eq('id', itemToDelete.id);
          if (error) {
               notification.error('Delete Error', 'Failed to delete event');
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
              <CalendarClock className="mr-2 w-6 h-6 text-primary-custom" />
              Program Timeline
          </h2>
          <Button onClick={handleSave} disabled={saving}>
              {saving ? <Loader2 className="animate-spin mr-2" /> : <Save className="mr-2 w-4 h-4" />}
              Save Changes
          </Button>
        </div>

        <DragReorderList 
            items={items}
            itemName="Event"
            onReorder={setItems}
            onDelete={handleDelete}
            onAdd={() => setItems([...items, { id: `temp-${Date.now()}`, title: 'New Event', date_month: 'Jan 2024', description: '' }])}
            renderItem={(item, index) => (
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label className="flex items-center">Event Title <HelpTooltip text="The main name of the milestone or event." /></Label>
                            <Input 
                                value={item.title || ''} 
                                onChange={(e) => handleUpdateItem(index, 'title', e.target.value)} 
                                placeholder="e.g. Program Launch"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="flex items-center">Date / Month <HelpTooltip text="When this event happened or will happen." /></Label>
                            <Input 
                                value={item.date_month || ''} 
                                onChange={(e) => handleUpdateItem(index, 'date_month', e.target.value)} 
                                placeholder="e.g. January 2024"
                            />
                        </div>
                    </div>
                    <RichTextEditor 
                        label="Description"
                        value={item.description}
                        onChange={(val) => handleUpdateItem(index, 'description', val)}
                        className="min-h-[80px]"
                    />
                </div>
            )}
        />
      </div>

      <div className="lg:col-span-1">
        <Card className="sticky top-24 bg-gray-50/50">
            <CardHeader><CardTitle className="text-sm text-gray-500">Timeline Preview</CardTitle></CardHeader>
            <CardContent>
                <div className="relative border-l-2 border-primary-custom/30 ml-3 space-y-8 pl-6 py-2">
                    {items.map((item, idx) => (
                        <div key={idx} className="relative">
                            <div className="absolute -left-[31px] top-1 h-4 w-4 rounded-full bg-primary-custom border-2 border-white shadow-sm"></div>
                            <span className="text-xs font-bold text-primary-custom uppercase tracking-wide">{item.date_month || 'Date'}</span>
                            <h4 className="text-sm font-bold text-gray-900 mt-1">{item.title || 'Event Title'}</h4>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-3">
                                {item.description ? item.description.replace(/<[^>]*>/g, '') : 'Description...'}
                            </p>
                        </div>
                    ))}
                    {items.length === 0 && <p className="text-xs text-gray-400 italic">No events added yet.</p>}
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
    </ErrorBoundary>
  );
};

export default TimelineSectionForm;