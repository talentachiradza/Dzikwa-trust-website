import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

const BackButton = ({ label = "Back", className, variant = "ghost", to, ...props }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    // If a specific destination is provided, use it
    if (to) {
      navigate(to);
      return;
    }

    // Check if there is a previous entry in the history stack
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      // Fallback to home if no history exists (e.g. opened in new tab)
      navigate('/');
    }
  };

  return (
    <Button 
      variant={variant} 
      onClick={handleBack} 
      className={cn("group gap-2 pl-0 hover:pl-2 transition-all duration-300", className)}
      {...props}
    >
      <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
      {label}
    </Button>
  );
};

export default BackButton;