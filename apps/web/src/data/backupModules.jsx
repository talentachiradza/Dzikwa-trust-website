import { TreePine, Wheat, GraduationCap, Trophy, Users, Package, Truck, BarChart3, MessageSquare, Settings, Database, HardDrive } from 'lucide-react';
import React from 'react';

export const MODULES_CONFIG = [
  // Row 1 - Core Programs
  {
    name: 'Reforestation',
    icon: <TreePine className="w-8 h-8 text-green-600" />,
    tables: ['reforestation_projects', 'tree_planting_events', 'biodiversity_metrics', 'ecosystem_restoration'],
    description: 'Projects, tree planting records, locations, species, and ecosystem data.',
  },
  {
    name: 'Food Security',
    icon: <Wheat className="w-8 h-8 text-yellow-600" />,
    tables: ['food_distributions', 'food_beneficiaries', 'food_inventory', 'food_deliveries', 'nutrition_programs'],
    description: 'Distribution records, inventory, beneficiary assistance, and community garden data.',
  },
  {
    name: 'Education',
    icon: <GraduationCap className="w-8 h-8 text-blue-600" />,
    tables: ['students', 'educational_resources', 'student_progress', 'attendance_records', 'classes', 'workshops', 'tutoring_sessions'],
    description: 'Student enrollment, academic performance, schedules, and resource library.',
  },
  // Row 2 - Community Programs
  {
    name: 'Sports & Arts',
    icon: <Trophy className="w-8 h-8 text-orange-600" />,
    tables: ['sports_participants', 'arts_participants', 'sports_events', 'arts_events', 'equipment_inventory', 'achievements', 'activity_logs'],
    description: 'Program enrollment, projects, event schedules, and equipment inventory.',
  },
  {
    name: 'Beneficiaries',
    icon: <Users className="w-8 h-8 text-teal-600" />,
    tables: ['beneficiaries', 'beneficiary_profiles', 'guardian_information', 'program_enrollments', 'support_history', 'case_notes', 'documents'],
    description: 'Highly sensitive beneficiary profiles, enrollment history, and case notes.',
    badge: 'Encrypted',
  },
  {
    name: 'Resources',
    icon: <Package className="w-8 h-8 text-indigo-600" />,
    tables: ['resources', 'asset_allocation', 'inventory_tracking', 'donations', 'volunteers', 'partners', 'grants', 'facilities'],
    description: 'Asset inventory, donation tracking, volunteer database, and partner information.',
  },
  // Row 3 - Operations
  {
    name: 'Pickup System',
    icon: <Truck className="w-8 h-8 text-cyan-600" />,
    tables: ['pickup_schedules', 'pickup_assignments', 'pickup_completions', 'vehicles', 'routes', 'delivery_confirmations'],
    description: 'Pickup schedules, routes, delivery confirmations, and vehicle logs.',
  },
  {
    name: 'Reports & Analytics',
    icon: <BarChart3 className="w-8 h-8 text-purple-600" />,
    tables: ['generated_reports', 'analytics_data', 'impact_metrics', 'report_templates', 'stakeholder_reports', 'dashboard_configs', 'reports', 'downloads'],
    description: 'Generated reports, dashboard data, impact metrics, and analytics configurations.',
  },
  {
    name: 'Messages & Comms',
    icon: <MessageSquare className="w-8 h-8 text-pink-600" />,
    tables: ['messages', 'group_conversations', 'group_messages', 'message_archives', 'notifications', 'announcements', 'sms_logs', 'email_logs', 'subscribers', 'contacts'],
    description: 'Internal messages, beneficiary notifications, and communication logs.',
  },
  // Row 4 - System
  {
    name: 'Settings & Config',
    icon: <Settings className="w-8 h-8 text-gray-600" />,
    tables: ['roles', 'permissions', 'security_settings', 'system_configurations'],
    description: 'System-wide settings, user roles, permissions, and security policies.',
  },
  {
    name: 'Core System',
    icon: <Database className="w-8 h-8 text-red-600" />,
    tables: ['profiles', 'users', 'audit_logs'],
    description: 'Core user data, authentication logs, and system audit trails.',
  },
  {
    name: 'Backup System',
    icon: <HardDrive className="w-8 h-8 text-slate-500" />,
    tables: ['backup_logs', 'backup_schedules', 'backup_admins'],
    description: 'Self-backup of the backup system logs, schedules, and admin users.',
    badge: 'Self-Backup',
  },
];

export const getAllModuleTables = () => {
    // Flatten all tables from all modules into a single array, ensuring no duplicates
    const allTables = MODULES_CONFIG.flatMap(module => module.tables);
    return [...new Set(allTables)];
}