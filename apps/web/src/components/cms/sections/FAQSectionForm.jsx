import React, { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import RichTextEditor from '../RichTextEditor';
import DragReorderList from '../DragReorderList';
import { supabase } from '@/lib/customSupabaseClient';
import { useNotification } from '@/hooks/useNotification';
import { Loader2, Save, HelpCircle } from 'lucide-react';
import ErrorBoundary from '../ErrorBoundary';

const FAQSectionForm = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const notification = useNotification();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('programs_faqs').select('*').order('order_position', { ascending: true });
    if (error) {
        notification.error("Fetch Error", "Failed to load FAQs.");
    } else if (data) {
        setItems(data);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
        const updates = items.map((item, index) => ({
            ...item,
            order_position: index,
            id: item.id.toString().includes('temp') ? undefined : item.id
        }));
        
        const { error } = await supabase.from('programs_faqs').upsert(updates);
        if (error) throw error;

        notification.success('Saved', 'FAQ updated successfully.');
        fetchData();
    } catch (error) {
        console.error(error);
        notification.error('Error', 'Failed to save changes.');
    } finally {
        setSaving(false);
    }
  };

  const handleDelete = async (index) => {
      const itemToDelete = items[index];
      if (itemToDelete.id && !itemToDelete.id.toString().includes('temp')) {
          await supabase.from('programs_faqs').delete().eq('id', itemToDelete.id);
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
          <h2 className="text-2xl font-bold flex items-center">
              <HelpCircle className="mr-2 w-6 h-6 text-primary-custom" />
              Frequently Asked Questions
          </h2>
          <Button onClick={handleSave} disabled={saving}>
              {saving ? <Loader2 className="animate-spin mr-2" /> : <Save className="mr-2 w-4 h-4" />}
              Save Changes
          </Button>
        </div>

        <DragReorderList 
            items={items}
            itemName="Question"
            onReorder={setItems}
            onDelete={handleDelete}
            onAdd={() => setItems([...items, { id: `temp-${Date.now()}`, question: 'New Question', answer: '', expand_by_default: false }])}
            renderItem={(item, index) => (
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Question</Label>
                        <Input 
                            value={item.question} 
                            onChange={(e) => handleUpdateItem(index, 'question', e.target.value)} 
                            placeholder="e.g. How do I apply?"
                            className="font-medium"
                        />
                    </div>
                    <RichTextEditor 
                        label="Answer"
                        value={item.answer}
                        onChange={(val) => handleUpdateItem(index, 'answer', val)}
                        className="min-h-[100px]"
                    />
                    <div className="flex items-center space-x-2">
                        <Checkbox 
                            id={`expand-${index}`}
                            checked={item.expand_by_default}
                            onCheckedChange={(checked) => handleUpdateItem(index, 'expand_by_default', checked)}
                        />
                        <Label htmlFor={`expand-${index}`} className="text-sm font-normal text-gray-600">
                            Expand by default
                        </Label>
                    </div>
                </div>
            )}
        />
    </div>
    </ErrorBoundary>
  );
};

export default FAQSectionForm;