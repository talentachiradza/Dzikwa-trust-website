import React, { useEffect, useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import RichTextEditor from '../RichTextEditor';
import DragReorderList from '../DragReorderList';
import HelpTooltip from '../HelpTooltip';
import { supabase } from '@/lib/customSupabaseClient';
import { useNotification } from '@/hooks/useNotification';
import { Loader2, Save, CalendarDays } from 'lucide-react';
import ErrorBoundary from '../ErrorBoundary';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const WeeklyScheduleSectionForm = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const notification = useNotification();

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase.from('programs_weekly_schedule').select('*').order('order_position', { ascending: true });
        if (error) throw error;
        if (data && isMounted) setItems(data);
      } catch (error) {
        console.error("Schedule Fetch Error:", error);
        notification.error("Fetch Error", "Failed to load schedule.");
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
        
        const { error } = await supabase.from('programs_weekly_schedule').upsert(updates);
        if (error) throw error;

        notification.success('Saved', 'Weekly schedule updated successfully.');
        
        // Refresh
        const { data } = await supabase.from('programs_weekly_schedule').select('*').order('order_position', { ascending: true });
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
          const { error } = await supabase.from('programs_weekly_schedule').delete().eq('id', itemToDelete.id);
          if (error) {
             notification.error('Delete Error', 'Failed to delete schedule item');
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
              <CalendarDays className="mr-2 w-6 h-6 text-primary-custom" />
              Weekly Schedule
          </h2>
          <Button onClick={handleSave} disabled={saving}>
              {saving ? <Loader2 className="animate-spin mr-2" /> : <Save className="mr-2 w-4 h-4" />}
              Save Changes
          </Button>
        </div>

        <DragReorderList 
            items={items}
            itemName="Day Activity"
            onReorder={setItems}
            onDelete={handleDelete}
            onAdd={() => setItems([...items, { id: `temp-${Date.now()}`, day_name: 'Monday', activity_description: '' }])}
            renderItem={(item, index) => (
                <div className="space-y-4">
                    <div className="w-full max-w-xs space-y-2">
                        <Label className="flex items-center">Day of Week <HelpTooltip text="Select the day for this activity." /></Label>
                         <Select 
                            value={item.day_name} 
                            onValueChange={(val) => handleUpdateItem(index, 'day_name', val)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select day" />
                            </SelectTrigger>
                            <SelectContent>
                                {DAYS.map(day => <SelectItem key={day} value={day}>{day}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <RichTextEditor 
                        label="Activity Description"
                        value={item.activity_description}
                        onChange={(val) => handleUpdateItem(index, 'activity_description', val)}
                        className="min-h-[80px]"
                        placeholder="e.g. 10:00 AM - Arts & Crafts"
                    />
                </div>
            )}
        />
      </div>

      <div className="lg:col-span-1">
        <Card className="sticky top-24 bg-gray-50/50">
            <CardHeader><CardTitle className="text-sm text-gray-500">Schedule Preview</CardTitle></CardHeader>
            <CardContent>
                <div className="space-y-2">
                    {items.map((item, idx) => (
                        <div key={idx} className="bg-white p-3 rounded border text-sm shadow-sm flex gap-3">
                            <div className="font-bold text-primary-custom w-24 shrink-0">{item.day_name}</div>
                            <div className="text-gray-600 truncate" dangerouslySetInnerHTML={{__html: item.activity_description?.replace(/<[^>]*>/g, '') || '...'}}></div>
                        </div>
                    ))}
                    {items.length === 0 && <p className="text-xs text-gray-400 italic">No schedule added.</p>}
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
    </ErrorBoundary>
  );
};

export default WeeklyScheduleSectionForm;