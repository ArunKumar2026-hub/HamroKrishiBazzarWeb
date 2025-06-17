
import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface ErrorDisplayProps {
  title?: string;
  message: string;
  className?: string; // Add className prop
}

export default function ErrorDisplay({ title = "एउटा त्रुटि भयो", message, className }: ErrorDisplayProps) {
  return (
    <Alert variant="destructive" className={className ? `my-4 ${className}`: "my-4"}>
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
}
