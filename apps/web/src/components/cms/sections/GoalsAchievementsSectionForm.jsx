import React, { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DragReorderList from '../DragReorderList';
import { supabase } from '@/lib/customSupabaseClient';
import { useNotification } from '@/hooks/useNotification';
import { Loader2, Save, Target } from 'lucide-react';
import ErrorBoundary from '../ErrorBoundary';

const GoalsAchievementsSectionForm = () => {
  const [goals, setGoals] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const notification = useNotification();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
        const [goalsRes, achRes] = await Promise.all([
            supabase.from('programs_goals').select('*').order('order_position', { ascending: true }),
            supabase.from('programs_achievements').select('*').order('order_position', { ascending: true })
        ]);

        if (goalsRes.error) throw goalsRes.error;
        if (achRes.error) throw achRes.error;

        setGoals(goalsRes.data || []);
        setAchievements(achRes.data || []);
    } catch (err) {
        notification.error("Fetch Error", err.message);
    } finally {
        setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
        const prepareUpdates = (list) => list.map((item, idx) => ({
            ...item,
            order_position: idx,
            id: item.id.toString().includes('temp') ? undefined : item.id
        }));

        const [gErr, aErr] = await Promise.all([
            supabase.from('programs_goals').upsert(prepareUpdates(goals)),
            supabase.from('programs_achievements').upsert(prepareUpdates(achievements))
        ]);

        if (gErr.error) throw gErr.error;
        if (aErr.error) throw aErr.error;

        notification.success('Saved', 'Stats updated successfully.');
        fetchData();
    } catch (error) {
        console.error(error);
        notification.error('Error', 'Failed to save changes.');
    } finally {
        setSaving(false);
    }
  };

  const deleteItem = async (table, list, setList, index) => {
      const itemToDelete = list[index];
      if (itemToDelete.id && !itemToDelete.id.toString().includes('temp')) {
          await supabase.from(table).delete().eq('id', itemToDelete.id);
      }
      const newItems = [...list];
      newItems.splice(index, 1);
      setList(newItems);
  };

  const updateItem = (list, setList, index, field, value) => {
      const newItems = [...list];
      newItems[index] = { ...newItems[index], [field]: value };
      setList(newItems);
  };

  const renderForm = (item, index, list, setList) => (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div className="space-y-2">
                <Label>Value</Label>
                <Input 
                    value={item.number_value} 
                    onChange={(e) => updateItem(list, setList, index, 'number_value', e.target.value)} 
                    placeholder="e.g. 500+"
                    className="font-bold"
                />
           </div>
           <div className="space-y-2">
                <Label>Description</Label>
                <Input 
                    value={item.description} 
                    onChange={(e) => updateItem(list, setList, index, 'description', e.target.value)} 
                />
           </div>
      </div>
  );

  if (loading) return <div className="p-8 flex justify-center"><Loader2 className="animate-spin" /></div>;

  return (
    <ErrorBoundary>
    <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold flex items-center">
              <Target className="mr-2 w-6 h-6 text-primary-custom" />
              Goals & Achievements
          </h2>
          <Button onClick={handleSave} disabled={saving}>
              {saving ? <Loader2 className="animate-spin mr-2" /> : <Save className="mr-2 w-4 h-4" />}
              Save Changes
          </Button>
        </div>

        <Tabs defaultValue="achievements" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
                <TabsTrigger value="goals">Future Goals</TabsTrigger>
            </TabsList>

            <TabsContent value="achievements" className="mt-6">
                <DragReorderList 
                    items={achievements}
                    itemName="Achievement"
                    onReorder={setAchievements}
                    onDelete={(idx) => deleteItem('programs_achievements', achievements, setAchievements, idx)}
                    onAdd={() => setAchievements([...achievements, { id: `temp-${Date.now()}`, number_value: '', description: '' }])}
                    renderItem={(item, index) => renderForm(item, index, achievements, setAchievements)}
                />
            </TabsContent>

            <TabsContent value="goals" className="mt-6">
                 <DragReorderList 
                    items={goals}
                    itemName="Goal"
                    onReorder={setGoals}
                    onDelete={(idx) => deleteItem('programs_goals', goals, setGoals, idx)}
                    onAdd={() => setGoals([...goals, { id: `temp-${Date.now()}`, number_value: '', description: '' }])}
                    renderItem={(item, index) => renderForm(item, index, goals, setGoals)}
                />
            </TabsContent>
        </Tabs>
    </div>
    </ErrorBoundary>
  );
};

export default GoalsAchievementsSectionForm;