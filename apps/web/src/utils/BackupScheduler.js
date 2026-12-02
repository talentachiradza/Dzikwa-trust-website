import { supabase } from '@/lib/customSupabaseClient';

class BackupScheduler {
  constructor() {
    this.timer = null;
  }

  async scheduleBackup(config) {
    console.log("Setting up automated backup schedule...", config);
    // Simulated scheduling logic for frontend environment
    this.timer = setInterval(async () => {
      await this.runBackup();
    }, 24 * 60 * 60 * 1000); // 24 hours
    return true;
  }

  cancelSchedule() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    return true;
  }

  async runBackup() {
    try {
      const { data, error } = await supabase.functions.invoke('backup-database', {
        body: { backup_type: 'full' }
      });
      if (error) throw error;
      
      // Update schedule record
      await supabase.from('backup_schedules').update({
        last_run: new Date().toISOString(),
        next_run: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
      }).eq('module_name', 'system');
      
      return data;
    } catch (err) {
      console.error("Scheduled backup failed:", err);
      throw err;
    }
  }

  async getScheduleStatus() {
    const { data } = await supabase.from('backup_schedules').select('*').single();
    return data || null;
  }
}

export const backupScheduler = new BackupScheduler();