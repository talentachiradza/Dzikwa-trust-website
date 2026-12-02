import { useToast } from '@/components/ui/use-toast';

export const useNotification = () => {
  const { toast } = useToast();

  const notify = (type, title, message) => {
    let variant = "default";
    let className = "";

    switch (type) {
      case 'success':
        className = "bg-green-600 text-white border-none";
        break;
      case 'error':
        variant = "destructive";
        break;
      case 'warning':
        className = "bg-yellow-500 text-white border-none";
        break;
      case 'info':
        className = "bg-blue-600 text-white border-none";
        break;
      default:
        break;
    }

    toast({
      title: title,
      description: message,
      variant: variant,
      className: className,
      duration: 3000,
    });
  };

  const success = (title, message) => notify('success', title, message);
  const error = (title, message) => notify('error', title, message);
  const warning = (title, message) => notify('warning', title, message);
  const info = (title, message) => notify('info', title, message);

  return { success, error, warning, info, notify };
};