import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { User, Calendar, CreditCard, DollarSign } from 'lucide-react';

const ApplicationCard = ({ application, onClick }) => {
  const getStatusColor = (status) => {
      switch(status?.toLowerCase()) {
          case 'approved': return 'bg-green-500 hover:bg-green-600';
          case 'rejected': return 'bg-red-500 hover:bg-red-600';
          case 'processing': return 'bg-blue-500 hover:bg-blue-600';
          default: return 'bg-yellow-500 hover:bg-yellow-600';
      }
  };

  return (
    <Card 
      className="p-4 hover:shadow-lg transition-all cursor-pointer border-l-4" 
      style={{ borderLeftColor: 'var(--primary-custom)' }}
      onClick={() => onClick(application)}
    >
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
             <div className="flex items-center gap-2">
                <h3 className="font-bold text-lg text-gray-900">{application.sponsor_full_name}</h3>
                <Badge className={`${getStatusColor(application.application_status)} text-white`}>
                    {application.application_status}
                </Badge>
             </div>
             <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1"><User className="w-3 h-3" /> Child: {application.children?.full_name || 'N/A'}</span>
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {format(new Date(application.submitted_at), 'MMM dd, yyyy')}</span>
             </div>
          </div>
          
          <div className="flex items-center gap-6">
             <div className="text-right">
                <p className="text-sm font-semibold text-gray-600">{application.sponsorship_type}</p>
                <p className="text-lg font-bold text-primary-custom flex items-center justify-end gap-1">
                   <DollarSign className="w-4 h-4" />{application.monthly_amount}
                </p>
             </div>
          </div>
       </div>
    </Card>
  );
};

export default ApplicationCard;